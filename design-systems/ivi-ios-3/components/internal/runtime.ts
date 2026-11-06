import type { CSSProperties } from 'react';

/**
 * The one sanctioned use of `style`: values that only exist at runtime (a prop colour, a measured
 * width, a progress share, an image URL for a mask) are passed as `--runtime-*` custom properties
 * and read by a named `@utility` in `styles/source.css`. Never pass a CSS property here.
 *
 * `runtimeVars({ accent: props.accentColor })` → `{ '--runtime-accent': '#f30745' }`.
 * Numbers become px; pass a string for unitless values or percentages.
 */
export const runtimeVars = (vars: Record<string, string | number | undefined | null | false>): CSSProperties => {
    const style: Record<string, string> = {};
    for (const [name, value] of Object.entries(vars)) {
        if (value === undefined || value === null || value === false) continue;
        style[`--runtime-${name}`] = typeof value === 'number' ? `${value}px` : value;
    }
    return style as CSSProperties;
};

/** Wraps an image path for `mask-image` / `background-image` runtime utilities. */
export const cssUrl = (path: string | undefined) => (path ? `url("${path}")` : undefined);
