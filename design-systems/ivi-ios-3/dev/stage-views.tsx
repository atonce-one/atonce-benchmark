import { assets } from './registry';
import { tokenElementId, visualTokens } from './tokens';

const FONT_SUFFIXES = ['.woff', '.woff2', '.ttf', '.otf'];

const isFont = (path: string) => FONT_SUFFIXES.some((suffix) => path.endsWith(suffix));

const AssetPreview = (props: { path: string }) => {
    if (isFont(props.path)) {
        return <span style={{ fontSize: 24 }}>Aa</span>;
    }
    return <img src={props.path} alt={props.path} />;
};

export const AssetsView = (props: { onCopy: (path: string) => void }) => (
    <div className="dev-assets">
        {assets.map((path) => (
            <div key={path} className="dev-asset">
                <div className="dev-asset-preview">
                    <AssetPreview path={path} />
                </div>
                <button type="button" className="dev-asset-path" onClick={() => props.onCopy(path)}>
                    {path}
                </button>
            </div>
        ))}
    </div>
);

export const TokensView = (props: { themeId: string; selected: string }) => (
    <div className="dev-tokens" data-theme={props.themeId}>
        {visualTokens.map((token) => {
            const value = props.themeId === 'dark' ? token.darkValue : token.lightValue;
            return (
                <div
                    key={token.name}
                    id={tokenElementId(token.name)}
                    className="dev-token"
                    data-selected={token.name === props.selected}
                >
                    <div
                        className="dev-token-preview"
                        style={token.kind === 'gradient' ? { backgroundImage: value } : { backgroundColor: value }}
                    />
                    <div className="dev-token-name">{token.name}</div>
                </div>
            );
        })}
    </div>
);
