# Storybook

A local viewer for this design system: its components, screens, assets and tokens, with no Atonce
backend. Atonce adds it when the design system is downloaded with `storybook=true`.

```bash
npm install
npm run dev
```

It opens `http://localhost:5273/dev/`. The open tab is kept in the URL hash: `#components`, `#screens`,
`#assets`, `#tokens`.

- **Components**: every file in `components/` (nested folders included), rendered from its `Preview` export (or the older `<Name>Preview`), with its
  `@labels`, description, props and source.
- **Screens**: the `.tsx` pages at the root and, in a download with `generations=true`, each
  `generations/<chat>/<page>.tsx`, in a frame sized from `resolutions.json`, in each theme of
  `themes.json` when the design system has one.
- **Assets**: the files under `asset-manager/`, packed there by a download with `assets=true`, which
  also points generated screens' global-id image URLs at them. `/asset-manager/<path>` and
  `./<path>` URLs both resolve against it, as they do in Atonce.
- **Tokens**: the colors of `styles/theme.css`, when the design system has one.

Each preview loads the design system's root `styles.css` and, when it has one, compiles its
`tailwind.css` with Tailwind, as Atonce's preview does.

`dev/`, `package.json`, `tsconfig.json`, `vite.config.ts` and what `npm` creates are listed in
`.atonceignore`, so uploading this folder back to Atonce leaves them out.
