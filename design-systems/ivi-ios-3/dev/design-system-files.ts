type Resolution = {
    id: string;
    enabled?: boolean;
    name: string;
    width: number;
    height: number;
    appearance?: string;
};

export type Theme = {
    id: string;
    enabled?: boolean;
    name: string;
    colorScheme?: string;
};

type Resolutions = { resolutions: Resolution[] };

type Themes = { default: string; themes: Theme[] };

const DEFAULT_RESOLUTIONS: Resolutions = {
    resolutions: [{ id: 'default', enabled: true, name: 'Default', width: 390, height: 844 }],
};

const DEFAULT_THEMES: Themes = {
    default: 'light',
    themes: [{ id: 'light', enabled: true, name: 'Light' }],
};

// why: mirrors PLATFORM_BY_APPEARANCE in base-backend's resolutions.py and frameAppearanceOf in
// workflow-ui: a resolution names an appearance, the preview document gets that appearance's platform
// as data-appearance, and an appearance Atonce does not know counts as iphone
const PLATFORM_BY_APPEARANCE: Record<string, string> = { iphone: 'ios', android: 'android', desktop: 'desktop' };

export const platformOf = (appearance?: string) =>
    PLATFORM_BY_APPEARANCE[appearance ?? ''] ?? PLATFORM_BY_APPEARANCE.iphone;

const firstOf = <T>(files: Record<string, unknown>, fallback: T): T =>
    (Object.values(files)[0] as T | undefined) ?? fallback;

export const resolutions = firstOf<Resolutions>(
    import.meta.glob('../resolutions.json', { eager: true, import: 'default' }),
    DEFAULT_RESOLUTIONS,
);

export const themes = firstOf<Themes>(
    import.meta.glob('../themes.json', { eager: true, import: 'default' }),
    DEFAULT_THEMES,
);

export const themeSource = firstOf<string>(
    import.meta.glob('../styles/theme.css', { eager: true, query: '?raw', import: 'default' }),
    '',
);

export const stylesSource = firstOf<string>(
    import.meta.glob('../styles.css', { eager: true, query: '?raw', import: 'default' }),
    '',
);
