import { IconAsset } from './internal/icon-asset';
import type { ComponentVariants, PropMeta, Text } from './types';

type PlayerControlName = "play" | "play_outline" | "pause" | "previous" | "backward" | "forward" | "next";
type PlayerIconSize = 12 | 16 | 20 | 32 | 40 | 56 | 72;

type PlayerIconProps = {
    name: PlayerControlName;
    size?: PlayerIconSize;
    className?: Text;
};

const playerSizeMap: Record<PlayerControlName, PlayerIconSize[]> = { play: [12, 16, 20, 32, 40, 56, 72], play_outline: [16, 20, 32, 40, 56, 72], pause: [16, 20, 32, 40, 56, 72], previous: [16, 20, 32, 40, 56, 72], backward: [16, 20, 32, 40, 56, 72], forward: [16, 20, 32, 40, 56, 72], next: [16, 20, 32, 40, 56, 72] };

/**
 * Part, not a section. A primary playback glyph: play, pause, seek or track skip; not a secondary control and not a keyboard key.
 * Sits on a poster or in the player. Do not confuse it with PlayerSecondaryIcon or with KeyIcon.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Play · 32 — <PlayerIcon name="play" size={32} />.
 * - Default size · 16 — <PlayerIcon name="play" />.
 * - Forward · 56 — <PlayerIcon name="forward" size={56} />.
 * @labels ivi, icon
 */
const PlayerIcon = ({ name, size = 16, className }: PlayerIconProps) => {
    const availableSizes = playerSizeMap[name];
    let actualSize: PlayerIconSize = size;
    if (!availableSizes.includes(size)) actualSize = availableSizes[0] ?? size;
    const src = `/asset-manager/ivi/ios/files/images/icons/player_${name}_${actualSize}.svg`;
    return <IconAsset src={src} label={name} size={actualSize} className={className} />;
};

export const playerIconMeta = {
    name: { label: 'Control' },
    size: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<PlayerIconProps>;

export const playerIconVariants = [
    { name: 'Play · 32', element: <PlayerIcon name="play" size={32} /> },
    { name: 'Pause · 32', element: <PlayerIcon name="pause" size={32} /> },
    { name: 'Default size · 16', element: <PlayerIcon name="play" /> },
    { name: 'Forward · 56', element: <PlayerIcon name="forward" size={56} /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: PlayerControlName[] = ['play', 'play_outline', 'pause', 'previous', 'backward', 'forward', 'next'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Controls · 16px (default)</span>
            <div className="grid grid-cols-4 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <PlayerIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Player row · 32 / 56 / 32</span>
            <div className="flex flex-wrap items-center gap-6">
                <PlayerIcon name="backward" size={32} />
                <PlayerIcon name="play" size={56} />
                <PlayerIcon name="forward" size={32} />
            </div>
        </div>
    </div>
);

export { PlayerIcon };
export { Preview as PlayerIconPreview };
