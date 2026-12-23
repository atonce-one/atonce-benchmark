// Screenshot the Claude Design artboards of collected trials, rendered on this machine, or serve them.
//
//   node --experimental-websocket skills/claude-design-collect/scripts/render.mjs <system folder>
//       [--ds <dir>] [--canvas-ds <dir>] [--serve] [--port <n>] [<task>/<trial> ...]
//   (<system folder> is runs/<run>/<system>; no trial: every <task>/<trial> with a canvas.json; Node 22 needs no flag)
//
// An artboard is a page of its canvas: it loads the canvas runtime as ./support.js, the installed design
// system from ds/<namespace>/, and its pictures from /_blob/<asset id>. This serves the same three from disk:
//   ./support.js      <system folder>/dc-runtime.js, the runtime the canvases were served (their
//                     artifact-type/dc-runtime.js)
//   ds/<namespace>/   <--canvas-ds>/project (design-systems/ivi-ios-claude), byte-identical to the copy on the
//                     canvases
//   /_blob/<id>       the file of <--ds>/asset-manager (design-systems/ivi-ios-3) with the sha256 that
//                     <trial>/blobs.json gives the asset; blobs.json is {asset id: sha256}, as list_assets
//                     reports them for the canvas
// Anything else answers 404, as it does on a canvas, so a picture that is dead there is dead here.
// Each artboard is shot in headless Chrome (CHROME names the binary) at the size <trial>/canvas.json gives the
// board, into <trial>/<Name>.png, once the page has loaded, the network is quiet and every picture is decoded.
// This is a render on this machine, not a capture of the canvas on claude.ai.
// --serve starts only the file server, on --port, and prints the URL of every artboard: opened as a file an
// artboard is blank, because ./support.js, ds/… and /_blob/… are not beside it.
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, extname, join, posix, resolve } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const stop = (message) => {
  console.error(message);
  process.exit(1);
};
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    ds: { type: 'string', default: join(repo, 'design-systems/ivi-ios-3') },
    'canvas-ds': { type: 'string', default: join(repo, 'design-systems/ivi-ios-claude') },
    serve: { type: 'boolean', default: false },
    port: { type: 'string', default: '5274' },
  },
});
const [systemArg, ...wanted] = positionals;
if (!systemArg) stop('usage: node render.mjs <system folder> [--ds <dir>] [--canvas-ds <dir>] [--serve] [--port <n>] [<task>/<trial> ...]');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.gif': 'image/gif' };
// why the race: a lazy picture outside the frame never loads, so its decode() never settles
const SETTLED = `Promise.race([
  Promise.all([document.fonts.ready, ...[...document.images].map((image) => image.decode().catch(() => {}))]),
  new Promise((done) => setTimeout(done, 5000)),
]).then(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))))`;

const runs = resolve(systemArg);
const runtime = join(runs, 'dc-runtime.js');
if (!existsSync(runtime)) stop(`the canvas runtime is missing: ${runtime}`);
if (!values.serve && !existsSync(CHROME)) stop(`no Chrome at ${CHROME}: set CHROME to the Chrome binary`);
const folders = (parent) =>
  readdirSync(parent, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
    .map((entry) => entry.name);
const trials = folders(runs)
  .flatMap((task) => folders(join(runs, task)).map((trial) => `${task}/${trial}`))
  .filter((trial) => existsSync(join(runs, trial, 'canvas.json')))
  .sort();
if (!trials.length) stop(`no <task>/<trial>/canvas.json under ${runs}`);
const boardsOf = (trial) => JSON.parse(readFileSync(join(runs, trial, 'canvas.json'), 'utf8')).boards;

const assetBySha = {};
for (const entry of readdirSync(join(resolve(values.ds), 'asset-manager'), { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = join(entry.parentPath ?? entry.path, entry.name);
  assetBySha[createHash('sha256').update(readFileSync(file)).digest('hex')] ??= file;
}
const blobs = {};
for (const trial of trials) {
  const table = join(runs, trial, 'blobs.json');
  if (existsSync(table)) Object.assign(blobs, JSON.parse(readFileSync(table, 'utf8')));
}

const dead = new Set();
const pictures = new Set();
function fileFor(url) {
  // why normalize after decoding: an encoded slash can bring back `..`, which must not leave the served folders
  const path = posix.normalize(decodeURIComponent(new URL(url, 'http://x').pathname));
  const blob = path.match(/^\/_blob\/([0-9a-f]+)$/);
  if (blob) {
    return assetBySha[blobs[blob[1]]] ?? null;
  }
  const page = path.match(/^\/c\/([^/]+)\/([^/]+)\/(.+)$/);
  if (!page) return null;
  const [, task, trial, rest] = page;
  if (rest === 'support.js') return runtime;
  const installed = rest.match(/^ds\/[^/]+\/(.+)$/);
  if (installed) return join(resolve(values['canvas-ds']), 'project', installed[1]);
  return join(runs, task, trial, rest);
}

const server = http.createServer((request, response) => {
  const file = fileFor(request.url);
  if (!file || !existsSync(file) || !statSync(file).isFile()) {
    if (!request.url.endsWith('/favicon.ico')) dead.add(request.url);
    response.writeHead(404).end();
    return;
  }
  if (request.url.startsWith('/_blob/')) pictures.add(request.url);
  response.writeHead(200, { 'content-type': TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream' });
  response.end(readFileSync(file));
});
await new Promise((ready) => server.listen(values.serve ? Number(values.port) : 0, '127.0.0.1', ready));
const origin = `http://127.0.0.1:${server.address().port}`;
const urlOf = (trial, name) => `${origin}/c/${`${trial}/${name}`.split('/').map(encodeURIComponent).join('/')}`;

if (values.serve) {
  for (const trial of wanted.length ? wanted : trials) {
    for (const name of Object.keys(boardsOf(trial))) console.log(urlOf(trial, name));
  }
  // why: the listening server keeps the process up until it is interrupted
  await new Promise(() => {});
}

const profile = mkdtempSync(join(tmpdir(), 'shoot-cd-'));
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${profile}`, '--remote-debugging-port=0', 'about:blank'], { stdio: 'ignore' });
const portFile = join(profile, 'DevToolsActivePort');
for (let tries = 0; tries < 200 && !existsSync(portFile); tries++) await sleep(100);
const [port, browserPath] = readFileSync(portFile, 'utf8').trim().split('\n');
const socket = new WebSocket(`ws://127.0.0.1:${port}${browserPath}`);
await new Promise((open, fail) => { socket.onopen = open; socket.onerror = fail; });
let lastId = 0;
const waiting = new Map();
const listeners = new Set();
socket.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (!message.id) return listeners.forEach((listener) => listener(message));
  const call = waiting.get(message.id);
  waiting.delete(message.id);
  if (message.error) call.reject(new Error(message.error.message));
  else call.resolve(message.result);
};
const send = (method, params = {}, sessionId) => new Promise((resolveCall, reject) => {
  waiting.set(++lastId, { resolve: resolveCall, reject });
  socket.send(JSON.stringify({ id: lastId, method, params, sessionId }));
});

async function shoot(url, width, height, out) {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const errors = [];
  let [lastActivity, loaded] = [Date.now(), false];
  const listener = ({ sessionId: from, method, params }) => {
    if (from !== sessionId) return;
    if (method === 'Page.loadEventFired') loaded = true;
    if (method.startsWith('Network.')) lastActivity = Date.now();
    if (method === 'Runtime.exceptionThrown') errors.push((params.exceptionDetails.exception?.description ?? params.exceptionDetails.text).split('\n')[0]);
    if (method === 'Runtime.consoleAPICalled' && params.type === 'error') errors.push(params.args.map((arg) => arg.value ?? arg.description ?? '').join(' ').split('\n')[0]);
  };
  listeners.add(listener);
  try {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false }, sessionId);
    for (const domain of ['Page', 'Runtime', 'Network']) await send(`${domain}.enable`, {}, sessionId);
    await send('Page.navigate', { url }, sessionId);
    const deadline = Date.now() + 30000;
    while (!(loaded && Date.now() - lastActivity > 1500)) {
      if (Date.now() > deadline) { errors.push('the page was not quiet after 30 s'); break; }
      await sleep(100);
    }
    await send('Runtime.evaluate', { expression: SETTLED, awaitPromise: true }, sessionId);
    const { data } = await send('Page.captureScreenshot', { format: 'png' }, sessionId);
    writeFileSync(out, Buffer.from(data, 'base64'));
  } finally {
    listeners.delete(listener);
    await send('Target.closeTarget', { targetId });
  }
  return errors;
}

let [shot, failed, withErrors, deadTotal] = [0, 0, 0, 0];
try {
  for (const trial of wanted.length ? wanted : trials) {
    for (const [name, board] of Object.entries(boardsOf(trial))) {
      const out = join(runs, trial, name.replace(/\.dc\.html$/, '.png'));
      dead.clear();
      pictures.clear();
      const named = new Set(readFileSync(join(runs, trial, name), 'utf8').match(/\/_blob\/[0-9a-f]+/g) ?? []);
      const errors = await shoot(urlOf(trial, name), board.w, board.h, out).catch((error) => [`FAILED: ${error.message}`]);
      const notes = [`pictures loaded ${pictures.size} of ${named.size} named`];
      if (dead.size) notes.push(`${dead.size} dead: ${[...dead].slice(0, 3).join(' ')}`);
      if (errors.length) notes.push(`${errors.length} page error(s): ${[...new Set(errors)].slice(0, 2).join(' | ').slice(0, 300)}`);
      if (errors.some((error) => error.startsWith('FAILED'))) failed++;
      else shot++;
      if (errors.length) withErrors++;
      deadTotal += dead.size;
      console.log(`${trial}/${name} ${board.w}x${board.h} ; ${notes.join(' ; ')}`);
    }
  }
  console.log(`${shot} artboard(s) shot ; ${withErrors} with a page error ; ${deadTotal} dead URL(s)`);
} finally {
  socket.close();
  chrome.kill();
  server.close();
  await sleep(300);
  rmSync(profile, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
