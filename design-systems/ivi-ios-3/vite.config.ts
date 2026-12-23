import { createReadStream, existsSync, readdirSync, statSync } from 'node:fs';
import { extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { isScreenFile, withScreenExport } from './dev/screen-exports';

const designSystemRoot = fileURLToPath(new URL('.', import.meta.url));
const assetsDirectory = resolve(designSystemRoot, 'asset-manager');
const ASSET_MANAGER_PREFIX = '/asset-manager/';
const VIEWER_PREFIX = '/dev/';
const VIRTUAL_ASSETS = 'virtual:ds-assets';

const CONTENT_TYPE: Record<string, string> = {
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
    '.avif': 'image/avif',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.otf': 'font/otf',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.lottie': 'application/zip+dotlottie',
    '.json': 'application/json',
};

const assetRelativePath = (pathname: string) => {
    if (pathname.startsWith(ASSET_MANAGER_PREFIX)) return pathname.slice(ASSET_MANAGER_PREFIX.length);
    if (pathname.startsWith(VIEWER_PREFIX)) return pathname.slice(VIEWER_PREFIX.length);
    return pathname.slice(1);
};

// why: Atonce resolves both "/asset-manager/<path>" and "./<path>" against the design system's
// Asset Manager folder; previews render in /dev/frame.html, so a "./" literal reaches the server as
// "/dev/<path>", and all of them map here
const assetFile = (url: string) => {
    const pathname = decodeURIComponent(url.split('?')[0].split('#')[0]);
    const relative = assetRelativePath(pathname);
    const candidate = resolve(assetsDirectory, relative);
    if (!candidate.startsWith(assetsDirectory + sep)) return null;
    if (!existsSync(candidate) || !statSync(candidate).isFile()) return null;
    return candidate;
};

const listFiles = (directory: string, prefix = ''): string[] =>
    existsSync(directory)
        ? readdirSync(directory, { withFileTypes: true })
              .filter((entry) => !entry.name.startsWith('.'))
              .sort((a, b) => a.name.localeCompare(b.name))
              .flatMap((entry) =>
                  entry.isDirectory()
                      ? listFiles(join(directory, entry.name), `${prefix}${entry.name}/`)
                      : [`${prefix}${entry.name}`],
              )
        : [];

const designSystemAssets = (): Plugin => ({
    name: 'design-system-assets',
    resolveId: (id) => (id === VIRTUAL_ASSETS ? `\0${VIRTUAL_ASSETS}` : null),
    load: (id) =>
        id === `\0${VIRTUAL_ASSETS}`
            ? `export const assets = ${JSON.stringify(
                  listFiles(assetsDirectory).map((path) => `${ASSET_MANAGER_PREFIX}${path}`),
              )};`
            : null,
    configureServer(server) {
        server.middlewares.use((request, response, next) => {
            const filePath = request.url ? assetFile(request.url) : null;
            if (!filePath) return next();
            response.setHeader(
                'Content-Type',
                CONTENT_TYPE[extname(filePath).toLowerCase()] ?? 'application/octet-stream',
            );
            response.setHeader('Cache-Control', 'no-cache');
            createReadStream(filePath).pipe(response);
        });
    },
});

const screenExports = (): Plugin => ({
    name: 'design-system-screen-exports',
    enforce: 'pre',
    transform: (code, id) =>
        !id.includes('?') && isScreenFile(relative(designSystemRoot, id).split(sep).join('/'))
            ? withScreenExport(code)
            : null,
});

// why: Tailwind scans for class names from the Vite root, so the root is the design system and the
// viewer is served from /dev/
export default defineConfig({
    root: designSystemRoot,
    publicDir: false,
    plugins: [screenExports(), react(), tailwindcss(), designSystemAssets()],
    resolve: { alias: { '@ds': resolve(designSystemRoot) } },
    server: {
        port: 5273,
        open: '/dev/',
        fs: { allow: [designSystemRoot] },
    },
    build: {
        outDir: resolve(designSystemRoot, 'dist'),
        emptyOutDir: true,
        rollupOptions: {
            input: {
                main: resolve(designSystemRoot, 'dev/index.html'),
                frame: resolve(designSystemRoot, 'dev/frame.html'),
            },
        },
    },
});
