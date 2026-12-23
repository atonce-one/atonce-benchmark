#!/usr/bin/env node
// Builds the Claude Design form of a base design system into its own folder.
//   node adapt.mjs build <base> <target> --namespace <Name> [--title "<title>"]   write <target>/project/
//   node adapt.mjs check <target> [port]                                          render every preview in one page
// The base's files are only read; `build` uses esbuild, typescript and react from <base>/node_modules, and runs
// `npm install` there when that folder is missing. The target ends up
// complete on its own: `check` and the upload read nothing outside it.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';

const FILE_CAP = 15 * 1024 * 1024; // one file of a system
const UPLOAD_CAP = 20 * 1024 * 1024; // one upload to the asset store
const SVG_CAP = 2 * 1024 * 1024;
const STORE_CAP = 5000; // uploads in one asset store
const BUNDLE_CAP = 6 * 1024 * 1024;
const MEDIA = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', mp4: 'video/mp4', webm: 'video/webm', pdf: 'application/pdf' };

const [command, ...args] = process.argv.slice(2);
const flag = (name) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : undefined);
const fail = (message) => {
  console.error(message);
  process.exit(1);
};
const walk = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]))
    : [];
const write = (file, content) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};

const dirs = () => [path.resolve(args[0] ?? fail(`${command} needs <base> <target>`)), path.resolve(args[1] ?? fail(`${command} needs <base> <target>`))];
if (command === 'build') await build(...dirs());
else if (command === 'check') check(path.resolve(args[0] ?? fail('check needs <target>')), Number(args[1] ?? 8010));
else fail('usage: adapt.mjs build <base> <target> --namespace <Name> | check <target> [port]');

// A video over the file cap is re-encoded on its way into the target, once; the base keeps its original.
function shrinkVideo(file, out) {
  if (fs.existsSync(out)) return;
  fs.mkdirSync(path.dirname(out), { recursive: true });
  try {
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', file, '-vf', 'scale=-2:1280', '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-maxrate', '3500k', '-bufsize', '7000k', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '128k', out]);
  } catch {
    fail(`ffmpeg is needed to shrink ${file} below 15 MiB; install it, or remove the video from assets.tsv`);
  }
  console.log(`re-encoded ${path.basename(file)}: ${(fs.statSync(out).size / 1048576).toFixed(1)} MB`);
}

async function build(base, target) {
  const namespace = flag('namespace') ?? fail('build needs --namespace <Name>, the global the bundle assigns (an identifier, like Ivi)');
  if (!/^[A-Z][A-Za-z0-9]*$/.test(namespace)) fail('--namespace must be a PascalCase identifier');
  const require = createRequire(path.join(base, 'package.json'));
  // The base's packages are not in git, so a fresh checkout has none: install them once, then go on.
  if (!fs.existsSync(path.join(base, 'node_modules'))) {
    console.log(`installing the packages of ${path.basename(base)} (first build on this checkout)`);
    try {
      execFileSync('npm', ['install', '--no-audit', '--no-fund'], { cwd: base, stdio: 'inherit' });
    } catch {
      fail(`"npm install" failed in ${base}; build needs its esbuild, typescript and react`);
    }
  }
  let esbuild, ts;
  try {
    esbuild = require('esbuild');
    ts = require('typescript');
    require.resolve('react');
  } catch {
    fail(`${base}/package.json must install esbuild (directly or through vite), typescript, react and react-dom; run "npm install" there after adding them`);
  }
  const out = path.join(target, 'project');
  const notes = [];
  const read = (rel) => fs.readFileSync(path.join(base, rel), 'utf8');

  // Assets: every row of assets.tsv is one upload. asset-map.json, written after the upload, maps a URL to /_blob/<id>.
  const assets = fs.existsSync(path.join(base, 'assets.tsv'))
    ? read('assets.tsv').split('\n').filter((line) => line.startsWith('/')).map((line) => {
        const [url, name] = line.split('\t');
        const [group, ...rest] = name.split('/');
        const source = decodeURI(url).slice(1);
        const original = path.join(base, source);
        // why: an archive is a second copy of files already listed, and a listed file that is gone cannot be uploaded
        if (!fs.existsSync(original) || source.endsWith('.zip')) return null;
        const sniffed = path.extname(name) ? undefined : sniff(original);
        const asset = { url, source, group: rest.length ? group : 'Other', file: `${rest.length ? rest.join('/') : group}${sniffed ? `.${sniffed}` : ''}`, type: MEDIA[sniffed ?? name.split('.').pop().toLowerCase()] };
        // The target keeps its own copy of every asset, at the path the Design System layout gives it.
        asset.local = path.join(out, 'assets', asset.group, asset.file);
        if (/\.(woff2?|ttf|otf)$/i.test(source)) asset.local = original; // fonts go to project/fonts/ below
        else if (asset.type?.startsWith('video/') && fs.statSync(original).size > FILE_CAP) shrinkVideo(original, asset.local);
        else if (!fs.existsSync(asset.local) || fs.statSync(asset.local).size !== fs.statSync(original).size) {
          fs.mkdirSync(path.dirname(asset.local), { recursive: true });
          fs.copyFileSync(original, asset.local);
        }
        asset.size = fs.statSync(asset.local).size;
        return asset;
      }).filter(Boolean)
    : [];
  const TEXT_ASSET = /\.(json|md|csv|txt)$/i;
  const uploads = assets.filter((a) => a.type);
  for (const asset of assets.filter((a) => !a.type)) {
    if (/\.(woff2?|ttf|otf)$/i.test(asset.file) || TEXT_ASSET.test(asset.file)) continue; // a text asset is a file of the system, copied above
    fs.rmSync(asset.local);
    notes.push(`${asset.source}: not a kind the asset store takes, left out`);
  }
  const mapFile = path.join(target, 'asset-map.json');
  const assetMap = fs.existsSync(mapFile) ? JSON.parse(fs.readFileSync(mapFile, 'utf8')) : {};

  // An upload's /_blob/<id> address exists only in the artifact that holds it. A design canvas installs a copy of the
  // bundle and the stylesheet, not the uploads, so there every such address is dead. So the pictures the components draw
  // themselves travel inside the bundle: an SVG a component source or the stylesheet names, by its full URL or by the
  // fixed start of a URL it builds, is embedded as a data: URI. Every other picture stays an upload, and a canvas
  // gives its own address for it in window.<namespace>Assets, which the bundle reads before its own table.
  const sourceText = [...walk(path.join(base, 'components')).filter((f) => /\.tsx?$/.test(f)).map((f) => fs.readFileSync(f, 'utf8')), read('styles.css'), read('styles/build.css')].join('\n');
  const named = [...new Set([...sourceText.matchAll(/\/asset-manager\/[^"'`\s)\\]*/g)].map((m) => decodeURI(m[0].split('${')[0])))];
  const drawn = assets.filter((a) => a.type && !/\.(woff2?|ttf|otf)$/i.test(a.file) && named.some((start) => decodeURI(a.url).startsWith(start)));
  const dataUri = (file) => `data:image/svg+xml,${encodeURIComponent(fs.readFileSync(file, 'utf8')).replace(/[\x27()]/g, (c) => `%${c.charCodeAt(0).toString(16)}`)}`;
  const embedded = Object.fromEntries(drawn.filter((a) => a.type === 'image/svg+xml').map((a) => [a.url, dataUri(a.local)]));
  const carried = drawn.filter((a) => a.type !== 'image/svg+xml'); // drawn by a component, too heavy to embed: a canvas copies these
  const address = { ...assetMap, ...embedded };
  const mapped = (text) => text.replace(/\/asset-manager\/[^"'`)\s\\]+/g, (url) => address[url] ?? address[encodeURI(decodeURI(url))] ?? url);

  write(path.join(out, 'rules/8-pictures-on-a-canvas.md'), [
    '# Pictures on a design canvas',
    `Read this before you show a picture of this system on a design canvas. The icons and marks that the components draw themselves (${Object.keys(embedded).length} SVG files) are inside \`components/bundle.js\`: they need nothing copied and work on every canvas.`,
    `Every other picture is an upload kept by id in this system. An upload's \`/_blob/<id>\` address works only inside the artifact that holds it, so on a canvas the address this system's bundle knows is dead and the picture shows broken. For each such picture a screen shows:`,
    `1. Copy the upload from this system to the canvas. The id is in \`project/design-system.json\`, under \`assetGroups.<Group>.files\`. The copy gets a new \`/_blob/<id>\` on the canvas.\n2. Tell the bundle the new address. In each artboard, right after the bundle's \`<script>\` tag:\n\n   \`\`\`html\n   <script>window.${namespace}Assets = Object.assign(window.${namespace}Assets || {}, { "/asset-manager/…/poster.jpg": "/_blob/<the canvas's id>" });</script>\n   \`\`\`\n\n   The key is the asset's URL as the component descriptions and examples write it. Where a prop takes a picture's URL, the canvas's own \`/_blob/<id>\` can be passed directly instead.`,
    `Never edit the canvas's copy of \`bundle.js\`: the next update of the system replaces it.`,
    carried.length ? `## Pictures a component draws by default\n\nThese ${carried.length} are not embedded. A component that shows one needs it copied as above.\n\n| Asset URL | Group | File |\n| --- | --- | --- |\n${carried.map((a) => `| \`${a.url}\` | ${a.group} | ${a.file} |`).join('\n')}` : '',
  ].filter(Boolean).join('\n\n') + '\n');
  if (carried.length) notes.push(`${carried.length} pictures a component draws are not SVG, so they are not embedded: a canvas copies the ones it shows (rules/8-pictures-on-a-canvas.md)`);

  // Fonts stay files: each @font-face source is copied to project/fonts/ and listed in tokens.json.
  const stylesheet = read('styles.css');
  const fonts = [];
  const fontFaces = [...stylesheet.matchAll(/@font-face\s*\{[^}]*\}/g)].map(([block]) => {
    const pick = (property) => block.match(new RegExp(`${property}\\s*:\\s*([^;]+);`))?.[1].trim();
    const urls = [...block.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((m) => m[1]);
    fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });
    for (const url of urls) fs.copyFileSync(path.join(base, decodeURI(url)), path.join(out, 'fonts', path.basename(url)));
    fonts.push({ family: pick('font-family').replace(/["']/g, ''), file: `fonts/${path.basename(urls[0])}`, weight: pick('font-weight') ?? '400', style: pick('font-style') ?? 'normal' });
    return urls.reduce((css, url) => css.replace(url, `../fonts/${path.basename(url)}`), block);
  });

  // Components: one file each. The description, the props type and the variants are read from the source, never retyped.
  const componentsDir = path.join(base, 'components');
  const sources = fs.readdirSync(componentsDir).filter((f) => /^[A-Z].*\.tsx$/.test(f)).map((f) => f.slice(0, -4)).sort();
  const sharedTypes = fs.existsSync(path.join(componentsDir, 'types.ts')) ? read('components/types.ts') : '';
  const reactTypes = new Set();
  const components = sources.map((name) => {
    const text = read(`components/${name}.tsx`);
    const file = ts.createSourceFile(`${name}.tsx`, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const component = { name, text, types: [], variants: [], description: '', exports: new Set() };
    for (const statement of file.statements) {
      if (ts.isImportDeclaration(statement) && statement.moduleSpecifier.text === 'react') {
        for (const element of statement.importClause?.namedBindings?.elements ?? []) {
          if (statement.importClause.isTypeOnly || element.isTypeOnly) reactTypes.add(element.name.text);
        }
      }
      if (ts.isTypeAliasDeclaration(statement) || ts.isInterfaceDeclaration(statement)) component.types.push({ name: statement.name.text, text: statement.getText(file).replace(/^export\s+/, '') });
      if (ts.isExportDeclaration(statement)) for (const element of statement.exportClause?.elements ?? []) component.exports.add(element.name.text);
      const declarations = ts.isVariableStatement(statement) ? statement.declarationList.declarations : ts.isFunctionDeclaration(statement) ? [statement] : [];
      for (const declaration of declarations) {
        const declared = declaration.name?.getText(file);
        if (statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) component.exports.add(declared);
        if (declared === name) {
          const comment = (ts.getLeadingCommentRanges(text, statement.getFullStart()) ?? []).map((r) => text.slice(r.pos, r.end)).filter((c) => c.startsWith('/**')).pop();
          if (comment) component.description = comment.replace(/^\/\*\*|\*\/$/g, '').split('\n').map((line) => line.replace(/^\s*\* ?/, '')).filter((line) => !line.startsWith('@')).join('\n').trim();
        }
        if (declared?.endsWith('Variants') && declaration.initializer) {
          let list = declaration.initializer;
          while (ts.isSatisfiesExpression(list) || ts.isAsExpression(list) || ts.isParenthesizedExpression(list)) list = list.expression;
          for (const item of ts.isArrayLiteralExpression(list) ? list.elements : []) {
            const property = (key) => item.properties?.find((p) => p.name?.getText(file) === key)?.initializer;
            if (property('name') && property('element')) component.variants.push({ name: property('name').text, jsx: property('element').getText(file) });
          }
        }
      }
    }
    component.variantsExport = [...component.exports].find((e) => e.endsWith('Variants'));
    component.group = /Icon$/.test(name) ? 'Icons' : /^Section, (top|bottom)/.test(component.description) ? 'Chrome' : /^Section/.test(component.description) ? 'Sections' : /^Part/.test(component.description) ? 'Parts' : 'Components';
    if (!component.description) notes.push(`${name}: no doc comment, so its README has no guidelines`);
    return component;
  });

  // Libraries: the React this system is written for, as two classic scripts that set window.React and window.ReactDOM.
  const reactVersion = require('react/package.json').version;
  const globals = { react: 'React', 'react-dom': 'ReactDOM', 'react-dom/client': 'ReactDOM' };
  // why wrap: a component that calls createElement itself, not JSX, must have its asset URLs resolved too
  const useGlobals = (names, wrap = false) => ({
    name: 'globals',
    setup(b) {
      b.onResolve({ filter: new RegExp(`^(${names.map((n) => n.replace('/', '\\/')).join('|')})$`) }, (a) => ({ path: a.path, namespace: 'global' }));
      b.onLoad({ filter: /.*/, namespace: 'global' }, (a) => ({ contents: wrap && a.path === 'react' ? 'module.exports = { ...window.React, createElement: require("react/jsx-runtime").createElement };' : `module.exports = window.${globals[a.path]};`, loader: 'js' }));
      b.onResolve({ filter: /^react\/jsx-(dev-)?runtime$/ }, () => ({ path: 'jsx', namespace: 'jsx' }));
      b.onLoad({ filter: /.*/, namespace: 'jsx' }, () => ({ contents: jsxRuntime(address, namespace), loader: 'js' }));
    },
  });
  const library = async (file, contents, plugins) => {
    const result = await esbuild.build({ stdin: { contents, resolveDir: base, loader: 'js' }, bundle: true, format: 'iife', minify: true, write: false, define: { 'process.env.NODE_ENV': '"production"' }, plugins, logLevel: 'warning' });
    write(path.join(out, 'components/lib', file), result.outputFiles[0].text);
  };
  await library('react.js', 'import * as React from "react"; window.React = React;', []);
  await library('react-dom.js', 'import * as ReactDOM from "react-dom"; import { createRoot, hydrateRoot } from "react-dom/client"; window.ReactDOM = { ...ReactDOM, createRoot, hydrateRoot };', [useGlobals(['react'])]);

  // The bundle: one classic script that assigns window.<namespace> with every component, its Preview and its variants.
  // Root pages: the product's own screens. Each is exported beside the components and shown as a showcase page.
  const pages = fs.readdirSync(base).filter((f) => f.endsWith('.tsx')).map((f) => {
    const text = read(f);
    const exported = text.match(/export\s+(?:default\s+)?function\s+(\w+)/)?.[1] ?? text.match(/export\s*\{\s*(\w+)/)?.[1] ?? text.match(/export\s+default\s+(\w+)/)?.[1];
    if (!exported) notes.push(`${f}: no exported screen found, so it has no showcase page`);
    return { file: f, stem: f.slice(0, -4), name: exported, text, isDefault: new RegExp(`export\\s+default\\s+(function\\s+)?${exported}\\b`).test(text) };
  }).filter((page) => page.name);
  const entry = [
    ...sources.map((name) => `export * from "./components/${name}";`),
    ...pages.map((page) => (page.isDefault ? `export { default as ${page.name} } from "./${page.stem}";` : `export { ${page.name} } from "./${page.stem}";`)),
  ].join('\n');
  const bundled = await esbuild.build({ stdin: { contents: entry, resolveDir: base, loader: 'tsx' }, bundle: true, format: 'iife', globalName: '__ds', jsx: 'automatic', minify: true, write: false, define: { 'process.env.NODE_ENV': '"production"' }, plugins: [useGlobals(Object.keys(globals), true)], logLevel: 'warning' });
  const header = `/* @ds-bundle: ${JSON.stringify({ format: 4, namespace, components: components.map((c) => ({ name: c.name })) })} */`;
  // why: consumers inline this script, and either sequence would end or escape the inline element
  const script = bundled.outputFiles[0].text.replaceAll('</script', '<\\/script').replaceAll('<!--', '<\\!--');
  const bundle = `${header}\n${script}\nwindow.${namespace} = __ds;\n`;
  if (Buffer.byteLength(bundle) > BUNDLE_CAP) fail(`components/bundle.js is ${Buffer.byteLength(bundle)} bytes, over the 6 MB cap`);
  write(path.join(out, 'components/bundle.js'), bundle);
  for (const host of new Set(bundle.match(/https?:\/\/[a-z0-9.-]+/g) ?? [])) notes.push(`bundle.js names ${host}: a component that loads from the network stays static in Claude Design`);

  // The ground of a preview: Claude Design gives a preview frame its own white page, which wins over the base's
  // :root rule, so a system drawn for a dark page would show white icons on white. Each preview states the base's
  // page background and text colour itself, with the value beside the variable in case the frame renames it.
  const rootRule = stylesheet.match(/:root\s*\{([^}]*)\}/)?.[1] ?? '';
  const grounded = [...rootRule.matchAll(/(?:^|;)\s*(background|background-color|color)\s*:\s*([^;]+)/g)].map(([, property, value]) => {
    const name = value.match(/^var\((--[\w-]+)\)$/)?.[1];
    const literal = name && read("styles/build.css").match(new RegExp(`${name}:\\s*([^;}]+)`))?.[1].trim();
    return `${property}:${literal && !literal.includes('var(') ? `var(${name}, ${literal})` : value.trim()}`;
  });
  // why on the root element: the frame takes "a root element plus one script" from a preview, so a style in <head> is lost
  const ground = `style="min-height:100vh;${grounded.join(';')}"`;

  // The stylesheet: the compiled classes, then the base rules of styles.css, with font and asset URLs repointed.
  const baseRules = stylesheet.replace(/@import[^;]+;/g, '').replace(/@font-face\s*\{[^}]*\}/g, '').trim();
  write(path.join(out, 'components/bundle.css'), mapped(`${read('styles/build.css')}\n${fontFaces.join('\n')}\n${baseRules}\n`));

  write(path.join(out, 'tokens.json'), `${JSON.stringify(tokens(read('styles/theme.css'), stylesheet, fonts, components, base, notes), null, 1)}\n`);

  // Types: documentation for the api cards. Helper types of a component are prefixed with its name so two files cannot clash.
  const declarations = [`import type { ${[...reactTypes].sort().join(', ')} } from 'react';`, sharedTypes.replace(/^import.*$/gm, '').replace(/^export /gm, '').trim()];
  for (const component of components) {
    const local = component.types.map((t) => t.name).filter((n) => !n.startsWith(component.name));
    const rename = (text) => local.reduce((result, n) => result.replace(new RegExp(`\\b${n}\\b(?!\\??:)`, 'g'), `${component.name}${n}`), text);
    const block = component.types.map((t) => rename(t.text));
    const props = component.types.some((t) => t.name === `${component.name}Props`) ? `${component.name}Props` : 'Record<string, never>';
    declarations.push(`// ${component.name}\n${block.join('\n')}\nexport declare function ${component.name}(props: ${props}): JSX.Element;`);
    component.propsText = component.types.some((t) => t.name === `${component.name}Props`) ? component.types.map((t) => t.text).join('\n\n') : undefined;
  }
  write(path.join(out, 'components/index.d.ts'), `${declarations.join('\n\n')}\n`);

  // One README and one live preview per component.
  for (const component of components) {
    const { name } = component;
    const examples = component.variants.map((v) => `// ${v.name}\n${v.jsx}`).join('\n\n');
    const readme = [
      component.description || `${name}.`,
      `## Use\n\n\`window.${namespace}.${name}\`, from \`components/bundle.js\`. Its classes are in \`components/bundle.css\`.`,
      examples && `## Examples\n\n\`\`\`tsx\n${examples}\n\`\`\``,
      component.propsText && `## Props\n\n\`\`\`ts\n${component.propsText}\n\`\`\``,
    ].filter(Boolean).join('\n\n');
    write(path.join(out, 'components', name, 'README.md'), `${readme}\n`);
    const preview = component.exports.has(`${name}Preview`)
      ? `React.createElement(${namespace}.${name}Preview)`
      : component.variantsExport
        ? `React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 24, padding: 24 } }, ${namespace}.${component.variantsExport}.map(function (v) { return React.createElement("div", { key: v.name }, v.element); }))`
        : null;
    if (!preview) {
      notes.push(`${name}: no Preview export and no variants, so it has no live preview`);
      continue;
    }
    write(path.join(out, 'components', name, 'preview.html'), `<!-- @dsCard group="${component.group}" height=360 -->\n<!DOCTYPE html>\n<html><body style="margin:0"><div id="root" ${ground}></div>\n<script>ReactDOM.createRoot(document.getElementById("root")).render(${preview});</script>\n</body></html>\n`);
  }

  for (const page of pages) {
    const dir = path.join(out, 'components', page.name);
    write(path.join(dir, 'README.md'), `A screen of the product, composed from this system's components: \`${page.file}\` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.\n\n## Source\n\n\`\`\`tsx\n${page.text.trim()}\n\`\`\`\n`);
    write(path.join(dir, 'preview.html'), `<!-- @dsCard group="Screens" page width=393 height=852 -->\n<!DOCTYPE html>\n<html><body style="margin:0"><div id="root" ${ground}></div>\n<script>ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(${namespace}.${page.name}));</script>\n</body></html>\n`);
  }

  // Asset groups: a README each, and the upload list the agent sends to the artifact's asset store. A path in the
  // list is relative to the target.
  const groups = [...new Set(uploads.map((a) => a.group))];
  for (const group of groups) {
    const readme = path.join(out, 'assets', group, 'README.md');
    const files = uploads.filter((a) => a.group === group);
    if (!fs.existsSync(readme)) write(readme, `${files.length} files of the base design system's \`${group}\` folder. In the base they are written as \`${path.dirname(files[0].url)}/…\`; here each is an upload of this system.\n`);
  }
  write(path.join(target, 'assets-upload.json'), `${JSON.stringify(uploads.map((a) => ({ group: a.group, name: a.file, path: path.relative(target, a.local), url: a.url, size: a.size, type: a.type })), null, 1)}\n`);

  // The index. An asset is recorded once it has a blob id in asset-map.json.
  const indexFile = path.join(out, 'design-system.json');
  const previous = fs.existsSync(indexFile) ? JSON.parse(fs.readFileSync(indexFile, 'utf8')) : {};
  const key = (file) => [...Buffer.from(file)].map((b) => (/[A-Za-z0-9_.\/-]/.test(String.fromCharCode(b)) ? String.fromCharCode(b) : `~${b.toString(16).padStart(2, '0')}`)).join('');
  const assetGroups = Object.fromEntries(groups.map((group) => {
    const uploaded = uploads.filter((a) => a.group === group && assetMap[a.url]);
    return [group, { name: group, tile: 'm', order: uploaded.map((a) => a.file), files: Object.fromEntries(uploaded.map((a) => [key(a.file), { name: a.file, blob: assetMap[a.url].replace('/_blob/', ''), size: a.size, type: a.type }])) }];
  }));
  const title = flag('title') ?? previous.title ?? namespace;
  write(indexFile, `${JSON.stringify({ v: 3, layout: 'files', createdOnFiles: previous.createdOnFiles ?? { v: 1, at: new Date().toISOString() }, editing: 'code', title, namespace, libraries: [{ name: 'react', version: reactVersion, global: 'React', file: 'components/lib/react.js' }, { name: 'react-dom', version: reactVersion, global: 'ReactDOM', file: 'components/lib/react-dom.js' }], sections: previous.sections ?? {}, groups, assetGroups, blobs: previous.blobs ?? {}, docs: previous.docs ?? { sections: [] }, lastChange: { by: flag('by') ?? 'Claude', at: new Date().toISOString(), via: 'claude-design-adapter', note: `built from ${path.basename(base)}` } }, null, 1)}\n`);

  // Caps. A miss here is a miss on upload, so it fails the build.
  const uploadPaths = new Set(uploads.map((a) => a.local));
  const files = walk(out).filter((f) => !uploadPaths.has(f));
  const bytes = files.reduce((sum, f) => sum + fs.statSync(f).size, 0);
  const problems = [
    ...files.filter((f) => fs.statSync(f).size > FILE_CAP).map((f) => `${path.relative(target, f)} is over 15 MiB`),
    ...uploads.filter((a) => a.size > (a.type === 'image/svg+xml' ? SVG_CAP : UPLOAD_CAP)).map((a) => `${a.source} is over the upload cap`),
    ...(uploads.length > STORE_CAP ? [`${uploads.length} assets, over the ${STORE_CAP} the asset store holds`] : []),
    ...(files.length > 4080 ? [`${files.length} files under project/, over 4,080`] : []),
    ...(bytes > 256 * 1048576 ? [`project/ is ${(bytes / 1048576).toFixed(0)} MiB, over 256`] : []),
  ];
  const authored = ['README.md', 'components/Cover/preview.html'].filter((f) => !fs.existsSync(path.join(out, f)));
  console.log(`project/: ${files.length} files of the system, ${(bytes / 1048576).toFixed(1)} MiB; ${components.length} components, ${pages.length} screens; ${uploads.length} assets to upload, ${Object.keys(assetMap).length} mapped`);
  for (const note of notes) console.log(`note: ${note}`);
  for (const file of authored) console.log(`to write by hand: project/${file}`);
  if (problems.length) fail(problems.map((p) => `over a cap: ${p}`).join('\n'));
}

// The asset store names a file's kind by its extension, so a picture without one gets it from its first bytes.
function sniff(file) {
  const head = Buffer.alloc(12);
  fs.readSync(fs.openSync(file, 'r'), head, 0, 12, 0);
  if (head.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return 'png';
  if (head[0] === 0xff && head[1] === 0xd8) return 'jpg';
  if (head.toString('latin1', 8, 12) === 'WEBP') return 'webp';
  return undefined;
}

// The automatic JSX runtime over window.React. Every host element passes through it, which is where an asset URL of the
// base (/asset-manager/…) becomes the address of its upload, including the URLs a component builds at run time.
function jsxRuntime(assetMap, namespace) {
  return `
const React = window.React;
const MAP = ${JSON.stringify(assetMap)};
const URL_PATTERN = /\\/asset-manager\\/[^"'\`)\\s]+/g;
// a design canvas has its own uploads: window.${namespace}Assets = { "/asset-manager/…": "/_blob/<its id>" } wins over MAP
const lookup = (url) => { const own = window.${namespace}Assets || {}; const plain = encodeURI(decodeURI(url)); return own[url] ?? own[plain] ?? MAP[url] ?? MAP[plain] ?? url; };
const fix = (value) => (typeof value === "string" && value.includes("/asset-manager/") ? value.replace(URL_PATTERN, lookup) : value);
function mapped(type, props) {
  if (typeof type !== "string" || !props) return props;
  let out = props;
  for (const key in props) {
    const value = props[key];
    let next = value;
    if (key === "style" && value && typeof value === "object") {
      for (const name in value) {
        const fixed = fix(value[name]);
        if (fixed !== value[name]) (next === value ? (next = { ...value }) : next)[name] = fixed;
      }
    } else next = fix(value);
    if (next !== value) (out === props ? (out = { ...props }) : out)[key] = next;
  }
  return out;
}
export const Fragment = React.Fragment;
export function jsx(type, props, key) {
  const { children, ...rest } = mapped(type, props);
  if (key !== undefined) rest.key = key;
  return children === undefined ? React.createElement(type, rest) : React.createElement(type, rest, children);
}
export function jsxs(type, props, key) {
  const { children, ...rest } = mapped(type, props);
  if (key !== undefined) rest.key = key;
  return React.createElement(type, rest, ...children);
}
export const jsxDEV = jsx;
export const createElement = (type, props, ...children) => React.createElement(type, mapped(type, props), ...children);
`;
}

// tokens.json from the Tailwind v4 @theme block: the names and values as the source has them, one list per family.
function tokens(theme, stylesheet, fonts, components, base, notes) {
  const families = { color: [], spacing: [], radius: [], shadow: [], blur: [], fontWeight: [], leading: [], tracking: [], breakpoint: [] };
  const prefixes = { color: 'color', spacing: 'spacing', radius: 'radius', shadow: 'shadow', 'inset-shadow': 'shadow', 'drop-shadow': 'shadow', blur: 'blur', 'font-weight': 'fontWeight', leading: 'leading', tracking: 'tracking', breakpoint: 'breakpoint' };
  const text = {};
  const stacks = {};
  const skipped = [];
  const aliases = [];
  let section = '';
  const usedBy = (suffix) => {
    const pattern = new RegExp(`[a-z]-${suffix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`);
    const users = components.filter((c) => pattern.test(c.text)).map((c) => c.name);
    return users.length ? ` Used by ${users.slice(0, 4).join(', ')}${users.length > 4 ? ` and ${users.length - 4} more` : ''}.` : '';
  };
  for (const line of theme.split('\n')) {
    const heading = line.match(/\/\*\s*─+\s*(.*?)\s*─+\s*\*\//);
    if (heading) section = heading[1].replace(/\.$/, '');
    const declaration = line.match(/^\s*--([a-z0-9_-]+?)(--line-height)?:\s*([^;]+);\s*(?:\/\*\s*(.*?)\s*\*\/)?/);
    if (!declaration || declaration[3].trim() === 'initial') continue;
    const [, name, lineHeight, raw, comment] = declaration;
    const value = raw.trim();
    if (name.startsWith('text-')) {
      (text[name] ??= { name }).usage = `${section}.${usedBy(name)}`;
      text[name][lineHeight ? 'lineHeight' : 'fontSize'] = value;
      continue;
    }
    if (name.startsWith('font-') && !name.startsWith('font-weight')) {
      stacks[name.slice(5)] = value;
      continue;
    }
    const prefix = Object.keys(prefixes).filter((p) => name === p || name.startsWith(`${p}-`)).sort((a, b) => b.length - a.length)[0];
    const family = prefixes[prefix];
    const plain = family === 'color' ? /^(#[0-9a-f]{3,8}|(rgba?|hsla?|oklch|oklab|lab|lch|color)\([0-9a-z .,%/-]+\))$/i.test(value) : !/var\(|url\(|color-mix\(/.test(value);
    const alias = family === 'color' && value.match(/^var\(--([a-z0-9-]+)\)$/)?.[1];
    if (alias) {
      aliases.push({ name, value: `{${alias}}`, usage: `${comment ?? section}. An alias of ${alias}.` });
      continue;
    }
    if (!family || !plain) {
      skipped.push(`--${name}: ${value}`);
      continue;
    }
    const suffix = name === prefix ? name : name.slice(prefix.length + 1);
    families[family].push({ name, value: family === 'color' ? value.toLowerCase() : value, usage: `${comment ?? section}.${usedBy(suffix)}`.replace(/\.\./g, '.') });
  }
  // why: an alias of a token that does not exist drops the entry on the page
  for (const entry of aliases) {
    if (families.color.some((t) => t.name === entry.value.slice(1, -1))) families.color.push(entry);
    else skipped.push(`--${entry.name}: ${entry.value}`);
  }
  if (skipped.length) notes.push(`${skipped.length} theme values are not tokens.json values and stay in bundle.css only: ${skipped.slice(0, 5).join('; ')}${skipped.length > 5 ? '; …' : ''}`);
  const theme0 = /color-scheme:\s*dark/.test(stylesheet) ? { id: 'dark', name: 'Dark' } : { id: 'light', name: 'Light' };
  const result = {
    name: path.basename(base),
    version: 1,
    meta: { source: 'code', folder: path.basename(base), file: 'styles/theme.css', synced: new Date().toISOString().slice(0, 10) },
    color: { themes: [theme0], tokens: families.color },
    type: { fonts, families: stacks, groups: [{ name: 'Text', family: Object.keys(stacks)[0], styles: Object.values(text).filter((s) => s.fontSize).map((s) => ({ ...s, name: s.name.slice(5) })) }] },
  };
  for (const family of Object.keys(families).slice(1)) if (families[family].length) result[family] = { tokens: families[family] };
  return result;
}

// Serves the target alone and renders every preview in one page, the way the Design System page frames one:
// the stylesheet, the libraries and the bundle are loaded first, then the preview's own script runs.
function check(target, port) {
  const project = path.join(target, 'project');
  const local = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(target, 'assets-upload.json'), 'utf8')).flatMap((a) => [[a.url, a.path], [decodeURI(a.url), a.path]]));
  const mapFile = path.join(target, 'asset-map.json');
  const blobs = fs.existsSync(mapFile) ? Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync(mapFile, 'utf8'))).map(([url, blob]) => [blob, url])) : {};
  const index = JSON.parse(fs.readFileSync(path.join(project, 'design-system.json'), 'utf8'));
  const previews = fs.readdirSync(path.join(project, 'components')).filter((c) => fs.existsSync(path.join(project, 'components', c, 'preview.html')));
  const page = `<!DOCTYPE html><html data-theme="dark"><head><meta charset="UTF-8"><link rel="stylesheet" href="/project/components/bundle.css">
${index.libraries.map((l) => `<script src="/project/${l.file}"></script>`).join('')}<script src="/project/components/bundle.js"></script></head><body>
<script>
// ?only=Name renders one preview alone: screens pin their own bars, so many in one document overlap
const only = new URLSearchParams(location.search).get("only");
const names = ${JSON.stringify(previews)}.filter((name) => !only || name === only);
window.__check = { total: names.length, failed: [], empty: [] };
(async () => {
  for (const name of names) {
    const html = await (await fetch("/project/components/" + name + "/preview.html")).text();
    const section = document.createElement("section");
    section.innerHTML = "<h2 style='font:12px monospace;color:#888;margin:16px'>" + name + "</h2><div id='root'></div>";
    document.body.appendChild(section);
    const script = html.match(/<script>([\\s\\S]*?)<\\/script>/);
    try { if (script) new Function(script[1])(); else section.querySelector("#root").innerHTML = html; } catch (error) { window.__check.failed.push(name + ": " + error.message); }
    section.querySelector("#root").id = "done-" + name;
  }
  await new Promise((resolve) => setTimeout(resolve, 1500));
  for (const name of names) if (!document.getElementById("done-" + name)?.childElementCount) window.__check.empty.push(name);
  window.__check.done = true;
  document.title = window.__check.failed.length + " failed, " + window.__check.empty.length + " empty of " + names.length;
})();
window.addEventListener("error", (event) => window.__check.failed.push("uncaught: " + event.message));
</script></body></html>`;
  const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', woff2: 'font/woff2', ...MEDIA };
  http.createServer((request, response) => {
    let url = decodeURI(request.url.split('?')[0]);
    if (url === '/') return response.writeHead(200, { 'content-type': 'text/html' }).end(page);
    // Before the upload the bundle still asks for an asset by its base URL; the upload list says where its copy is.
    if (blobs[url]) url = decodeURI(blobs[url]);
    const file = [path.join(target, url), path.join(target, local[request.url.split('?')[0]] ?? local[url] ?? '\0')].find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
    if (!file || url.includes('..')) return response.writeHead(404).end();
    response.writeHead(200, { 'content-type': types[file.split('.').pop()] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
  }).listen(port, '127.0.0.1', () => console.log(`check: http://127.0.0.1:${port}/  (window.__check holds the result; add ?only=<Name> for one preview)`));
}
