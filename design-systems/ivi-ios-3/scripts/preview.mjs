// Renders one root page or component in a browser, with nothing but this folder:
//   npm run preview -- home            a root page
//   npm run preview -- components/Button   a component's own Preview
import fs from 'node:fs';
import * as esbuild from 'esbuild';

const target = (process.argv[2] ?? 'home').replace(/\.tsx$/, '');
if (!fs.existsSync(`${target}.tsx`)) {
  console.error(`No such file: ${target}.tsx`);
  process.exit(1);
}

fs.mkdirSync('.preview', { recursive: true });
fs.writeFileSync(
  '.preview/index.html',
  `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${target}</title><link rel="stylesheet" href="/styles.css"></head>
<body style="margin:0"><div id="root"></div><script src="/.preview/app.js"></script></body></html>\n`,
);

// A component file exports its showcase as <Name>Preview; a root page exports the screen itself.
const entry = `
import { createRoot } from "react-dom/client";
import * as Module from "./${target}";
const exported = Object.entries(Module);
const View = (exported.find(([name]) => name.endsWith("Preview")) ?? exported.find(([, value]) => typeof value === "function"))?.[1];
if (!View) throw new Error("${target}.tsx exports no component");
createRoot(document.getElementById("root")).render(<View />);
`;

const context = await esbuild.context({
  stdin: { contents: entry, loader: 'tsx', resolveDir: '.', sourcefile: 'preview-entry.tsx' },
  bundle: true,
  format: 'iife',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"development"' },
  outfile: '.preview/app.js',
  logLevel: 'warning',
});
await context.watch();
// The folder is the web root, so the absolute /asset-manager/… and /styles.css URLs resolve as written.
const { port } = await context.serve({ servedir: '.', host: '127.0.0.1', port: Number(process.env.PORT ?? 8000) });
console.log(`${target}: http://127.0.0.1:${port}/.preview/`);
