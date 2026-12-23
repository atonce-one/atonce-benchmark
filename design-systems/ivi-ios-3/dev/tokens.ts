import { stylesSource, themeSource } from './design-system-files';

export type VisualToken = {
    name: string;
    kind: 'color' | 'gradient';
    lightValue: string;
    darkValue: string;
};

const TOKEN_DECLARATION_PATTERN = /^\s*(--[a-z0-9-]+)\s*:\s*([^;]+);/gm;
const CUSTOM_PROPERTY_PREFIX = '--';

const ROOT_SELECTOR = ':root';
const DARK_SELECTOR = '[data-theme="dark"]';

const blockContentsAt = (source: string, markerIndex: number) => {
    const openingBraceIndex = source.indexOf('{', markerIndex);
    if (markerIndex < 0 || openingBraceIndex < 0) return '';

    let depth = 1;
    for (let index = openingBraceIndex + 1; index < source.length; index += 1) {
        if (source[index] === '{') depth += 1;
        if (source[index] === '}') depth -= 1;
        if (depth === 0) return source.slice(openingBraceIndex + 1, index);
    }

    return '';
};

const blockContents = (source: string, marker: string) => blockContentsAt(source, source.indexOf(marker));

const everyBlockContents = (source: string, marker: string) => {
    const blocks: string[] = [];
    for (let index = source.indexOf(marker); index >= 0; index = source.indexOf(marker, index + 1)) {
        blocks.push(blockContentsAt(source, index));
    }
    return blocks.join('\n');
};

const declarationsFrom = (source: string) =>
    new Map(
        Array.from(source.matchAll(TOKEN_DECLARATION_PATTERN), (match) => [
            match[1],
            match[2].trim(),
        ]),
    );

const resolveTokenValue = (
    name: string,
    declarations: Map<string, string>,
    resolving = new Set<string>(),
): string => {
    const value = declarations.get(name) ?? 'transparent';
    if (resolving.has(name)) return value;

    const nextResolving = new Set(resolving).add(name);
    return value.replace(/var\((--[a-z0-9-]+)\)/g, (reference, referencedName: string) =>
        declarations.has(referencedName)
            ? resolveTokenValue(referencedName, declarations, nextResolving)
            : reference,
    );
};

const themeTokenDeclarations = declarationsFrom(blockContents(themeSource, '@theme'));
// why: a theme token is often an alias of a variable the root styles.css declares, and the viewer page
// does not load that stylesheet, so its :root and dark declarations are read here to resolve them
const baseTokenDeclarations = new Map([
    ...declarationsFrom(everyBlockContents(stylesSource, ROOT_SELECTOR)),
    ...themeTokenDeclarations,
]);
const darkTokenDeclarations = new Map([
    ...baseTokenDeclarations,
    ...declarationsFrom(everyBlockContents(stylesSource, DARK_SELECTOR)),
    ...declarationsFrom(blockContents(themeSource, DARK_SELECTOR)),
]);
const visualTokenNames = Array.from(themeTokenDeclarations.keys()).filter(
    (name) => name.startsWith('--color-') || name.startsWith('--background-image-'),
);
export const visualTokens: VisualToken[] = visualTokenNames.map((name) => ({
    name,
    kind: name.startsWith('--background-image-') ? 'gradient' : 'color',
    lightValue: resolveTokenValue(name, baseTokenDeclarations),
    darkValue: resolveTokenValue(name, darkTokenDeclarations),
}));

export const tokenElementId = (name: string) =>
    `token-${name.startsWith(CUSTOM_PROPERTY_PREFIX) ? name.slice(CUSTOM_PROPERTY_PREFIX.length) : name}`;
