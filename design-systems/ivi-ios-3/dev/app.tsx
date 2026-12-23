import { useState } from 'react';
import { platformOf, resolutions, themes, type Theme } from './design-system-files';
import { AssetsView, TokensView } from './stage-views';
import { tokenElementId, visualTokens } from './tokens';
import { InfoPanel } from './info-panel';
import { readProps } from './component-info';
import { assets, components, screens } from './registry';

const TAB = {
    components: 'components',
    screens: 'screens',
    assets: 'assets',
    tokens: 'tokens',
} as const;

type Tab = (typeof TAB)[keyof typeof TAB];

const TABS: readonly string[] = Object.values(TAB);

const TAB_LABEL: Record<Tab, string> = {
    components: 'Components',
    screens: 'Screens',
    assets: 'Assets',
    tokens: 'Tokens',
};

const ZOOM_OPTIONS = [1, 0.75, 0.5];

const enabledResolutions = resolutions.resolutions.filter((resolution) => resolution.enabled !== false);
const enabledThemes = themes.themes.filter((theme) => theme.enabled !== false);

const frameUrl = (target: Record<string, string>, theme?: Theme, appearance?: string) =>
    `./frame.html?${new URLSearchParams({
        ...target,
        theme: theme?.id ?? '',
        colorScheme: theme?.colorScheme ?? '',
        appearance: platformOf(appearance),
    })}`;

const propsLabel = (count: number) => `${count} ${count === 1 ? 'prop' : 'props'}`;

type ListItem = { id: string; title: string; note: string };

const componentItems = (): ListItem[] =>
    components.map((entry) => ({
        id: entry.name,
        title: entry.name,
        note: entry.Preview ? propsLabel(readProps(entry.source, entry.name, entry.meta).length) : 'no preview',
    }));

const assetItems = (): ListItem[] =>
    assets.map((path) => ({ id: path, title: path.split('/').pop() ?? path, note: path }));

const tabItems = (tab: Tab): ListItem[] => {
    if (tab === TAB.components) return componentItems();
    if (tab === TAB.screens) return screens.map((entry) => ({ id: entry.path, title: entry.name, note: entry.path }));
    if (tab === TAB.assets) return assetItems();
    return visualTokens.map((token) => ({ id: token.name, title: token.name, note: '' }));
};

const tabFromHash = () => {
    const value = window.location.hash.replace('#', '');

    return TABS.includes(value) ? (value as Tab) : TAB.components;
};

export const App = () => {
    const [tab, setTab] = useState<Tab>(tabFromHash);
    const [componentName, setComponentName] = useState(components[0]?.name ?? '');
    const [screenPath, setScreenPath] = useState(screens[0]?.path ?? '');
    const [resolutionId, setResolutionId] = useState(enabledResolutions[0]?.id ?? '');
    const [themeId, setThemeId] = useState(themes.default);
    const [zoom, setZoom] = useState(1);
    const [copiedAsset, setCopiedAsset] = useState('');
    const [tokenName, setTokenName] = useState(visualTokens[0]?.name ?? '');

    const component = components.find((entry) => entry.name === componentName);
    const screen = screens.find((entry) => entry.path === screenPath);
    const resolution =
        enabledResolutions.find((entry) => entry.id === resolutionId) ?? enabledResolutions[0];
    const theme = enabledThemes.find((entry) => entry.id === themeId) ?? enabledThemes[0];

    const items = tabItems(tab);

    const activeId =
        tab === TAB.components
            ? componentName
            : tab === TAB.screens
              ? screenPath
              : tab === TAB.tokens
                ? tokenName
                : '';

    const selectItem = (id: string) => {
        if (tab === TAB.components) setComponentName(id);
        if (tab === TAB.screens) setScreenPath(id);
        if (tab === TAB.assets) copyPath(id);
        if (tab === TAB.tokens) {
            setTokenName(id);
            document.getElementById(tokenElementId(id))?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
                inline: 'nearest',
            });
        }
    };

    const copyPath = (path: string) => {
        navigator.clipboard.writeText(path).then(() => setCopiedAsset(path));
    };

    const showInfo = (tab === TAB.components && component) || (tab === TAB.screens && screen);

    return (
        <div className="dev-layout">
            <nav className="dev-sidebar">
                <div className="dev-tabs">
                    {(Object.keys(TAB_LABEL) as Tab[]).map((name) => (
                        <button
                            key={name}
                            type="button"
                            className="dev-tab"
                            data-active={tab === name}
                            onClick={() => {
                                window.location.hash = name;
                                setTab(name);
                            }}
                        >
                            {TAB_LABEL[name]}
                        </button>
                    ))}
                </div>

                <div className="dev-list">
                    {items.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            className={
                                tab === TAB.tokens
                                    ? 'dev-list-item dev-list-item-single-line'
                                    : 'dev-list-item'
                            }
                            data-active={item.id === activeId}
                            onClick={() => selectItem(item.id)}
                            title={tab === TAB.tokens ? item.title : undefined}
                        >
                            {item.title}
                            {item.note ? <span className="dev-list-note">{item.note}</span> : null}
                        </button>
                    ))}
                </div>
            </nav>

            <main
                className="dev-main"
                data-token-theme={tab === TAB.tokens ? (theme?.id ?? 'light') : undefined}
            >
                <div className="dev-toolbar">
                    <h1>
                        {tab === TAB.components ? component?.name : null}
                        {tab === TAB.screens ? screen?.name : null}
                        {tab === TAB.assets ? `Assets (${assets.length})` : null}
                        {tab === TAB.tokens ? `Tokens (${visualTokens.length})` : null}
                    </h1>

                    {(tab === TAB.screens || tab === TAB.components) && resolution ? (
                        <>
                            <select
                                value={resolution.id}
                                onChange={(event) => setResolutionId(event.target.value)}
                            >
                                {enabledResolutions.map((entry) => (
                                    <option key={entry.id} value={entry.id}>
                                        {entry.name} — {entry.width}×{entry.height}
                                    </option>
                                ))}
                            </select>
                            <select
                                value={theme?.id ?? ''}
                                onChange={(event) => setThemeId(event.target.value)}
                            >
                                {enabledThemes.map((entry) => (
                                    <option key={entry.id} value={entry.id}>
                                        {entry.name}
                                    </option>
                                ))}
                            </select>
                            <span>
                                appearance: {resolution.appearance ?? 'none'}
                            </span>
                            {tab === TAB.screens ? (
                            <select
                                value={zoom}
                                onChange={(event) => setZoom(Number(event.target.value))}
                            >
                                {ZOOM_OPTIONS.map((value) => (
                                    <option key={value} value={value}>
                                        {Math.round(value * 100)}%
                                    </option>
                                ))}
                            </select>
                            ) : null}
                        </>
                    ) : null}

                    {tab === TAB.tokens ? (
                        <select
                            aria-label="Token theme"
                            value={theme?.id ?? ''}
                            onChange={(event) => setThemeId(event.target.value)}
                        >
                            {enabledThemes.map((entry) => (
                                <option key={entry.id} value={entry.id}>
                                    {entry.name}
                                </option>
                            ))}
                        </select>
                    ) : null}

                    {tab === TAB.assets && copiedAsset ? <span>Copied: {copiedAsset}</span> : null}
                </div>

                <div className="dev-body" data-with-info={Boolean(showInfo)}>
                    <div className="dev-stage">
                        {tab === TAB.components && resolution ? (
                            component?.Preview ? (
                                <iframe
                                    className="dev-canvas"
                                    title={component.name}
                                    src={frameUrl({ component: component.name }, theme, resolution.appearance)}
                                    style={{ width: resolution.width, height: resolution.height }}
                                />
                            ) : (
                                <div className="dev-empty">
                                    The component has no Preview export
                                </div>
                            )
                        ) : null}

                        {tab === TAB.screens && screen && resolution ? (
                            <div
                                className="dev-screen-frame"
                                style={{
                                    width: resolution.width * zoom,
                                    height: resolution.height * zoom,
                                }}
                            >
                                <iframe
                                    title={screen.name}
                                    src={frameUrl({ screen: screen.path }, theme, resolution.appearance)}
                                    style={{
                                        width: resolution.width,
                                        height: resolution.height,
                                        transform: `scale(${zoom})`,
                                        transformOrigin: 'top left',
                                        border: 0,
                                    }}
                                />
                            </div>
                        ) : null}

                        {tab === TAB.assets ? <AssetsView onCopy={copyPath} /> : null}

                        {tab === TAB.tokens ? (
                            <TokensView themeId={theme?.id ?? 'light'} selected={tokenName} />
                        ) : null}
                    </div>

                    {tab === TAB.components && component ? (
                        <InfoPanel
                            name={component.name}
                            path={component.path}
                            source={component.source}
                            meta={component.meta}
                            showProps
                        />
                    ) : null}

                    {tab === TAB.screens && screen ? (
                        <InfoPanel
                            name={screen.name}
                            path={screen.path}
                            source={screen.source}
                            meta={{}}
                            showProps={false}
                        />
                    ) : null}
                </div>
            </main>
        </div>
    );
};
