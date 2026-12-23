import type { ComponentType } from 'react';
import { declarationIndex } from './screen-exports';

export type PropMetaEntry = { label?: string; hidden?: boolean; hideable?: boolean };

export type ComponentEntry = {
    name: string;
    path: string;
    source: string;
    Preview?: ComponentType;
    meta: Record<string, PropMetaEntry>;
};

export type ScreenEntry = {
    name: string;
    path: string;
    source: string;
    Screen: ComponentType;
};

type UnknownModule = Record<string, unknown>;

const componentModules = import.meta.glob(['../components/**/*.{tsx,jsx}', '!../components/**/*.test.{tsx,jsx}'], {
    eager: true,
}) as Record<string, UnknownModule>;

const componentSources = import.meta.glob(['../components/**/*.{tsx,jsx}', '!../components/**/*.test.{tsx,jsx}'], {
    eager: true,
    query: '?raw',
    import: 'default',
}) as Record<string, string>;

const screenModules = import.meta.glob(['../*.tsx', '../generations/*/*.tsx', '!../**/*.test.tsx'], { eager: true }) as Record<
    string,
    UnknownModule
>;

const screenSources = import.meta.glob(['../*.tsx', '../generations/*/*.tsx', '!../**/*.test.tsx'], {
    eager: true,
    query: '?raw',
    import: 'default',
}) as Record<string, string>;

// why: mirrors COMPONENT_SOURCE_SUFFIXES in base-backend's component_names.py
const SOURCE_SUFFIXES = ['.tsx', '.jsx'];

const fileName = (path: string) => {
    const base = path.split('/').pop() ?? path;
    const suffix = SOURCE_SUFFIXES.find((candidate) => base.endsWith(candidate));
    return suffix ? base.slice(0, -suffix.length) : base;
};

const isComponent = (value: unknown): value is ComponentType =>
    typeof value === 'function' || (typeof value === 'object' && value !== null && '$$typeof' in value);

const metaOf = (module: UnknownModule, name: string) => {
    const legacyKey = `${name.charAt(0).toLowerCase()}${name.slice(1)}Meta`;
    const value = module.meta ?? module[legacyKey];
    return typeof value === 'object' && value !== null
        ? (value as Record<string, PropMetaEntry>)
        : {};
};

export const components: ComponentEntry[] = Object.entries(componentModules)
    .map(([path, module]) => {
        const name = fileName(path);
        // why: mirrors previewExportName in base-backend's component_props_ast.js, which takes the
        // Preview export and falls back to the legacy <Name>Preview alias
        const preview = module.Preview ?? module[`${name}Preview`];

        return {
            name,
            path: path.replace('../', ''),
            source: componentSources[path] ?? '',
            Preview: isComponent(preview) ? preview : undefined,
            meta: metaOf(module, name),
        };
    })
    .filter((entry) => entry.name !== 'types')
    .sort((a, b) => a.name.localeCompare(b.name));

const pascalCase = (name: string) =>
    name
        .replaceAll('_', '-')
        .split('-')
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join('');

const isCapitalized = (name: string) => name.charAt(0) >= 'A' && name.charAt(0) <= 'Z';

// why: mirrors screen_component_name in base-backend's preview, which mounts the default export,
// else the last capitalized named export, else the component named after the file
const screenComponentOf = (module: UnknownModule, source: string, name: string) => {
    const exported = Object.keys(module)
        .filter((key) => isCapitalized(key) && isComponent(module[key]))
        .sort((a, b) => declarationIndex(source, a) - declarationIndex(source, b));
    const screen = module.default ?? module[exported.at(-1) ?? pascalCase(name)];
    return isComponent(screen) ? screen : null;
};

export const screens: ScreenEntry[] = Object.entries(screenModules)
    .map(([path, module]) => {
        const name = fileName(path);
        const source = screenSources[path] ?? '';

        return {
            name,
            path: path.replace('../', ''),
            source,
            Screen: screenComponentOf(module, source, name),
        };
    })
    .filter((entry): entry is ScreenEntry => entry.Screen !== null)
    .sort((a, b) => a.name.localeCompare(b.name));

export { assets } from 'virtual:ds-assets';
