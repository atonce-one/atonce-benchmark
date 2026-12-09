import { IconAsset } from './internal/icon-asset';
import type { ComponentVariants, PropMeta, Text } from './types';

type PlayerSecondaryName = "airplay" | "airplay_off" | "airplay_on_base" | "chromecast_off" | "chromecast_on" | "fullscreen" | "fullscreen_collapse" | "fullscreen_expand" | "googlecast" | "googlecast_on_base" | "horizontal_orientation_off" | "horizontal_orientation_on" | "locked" | "more_left" | "more_up" | "no_audio" | "no_subtitles" | "picture_in_picture" | "problem" | "series" | "settings" | "speed" | "subtitles" | "subtitles_solid" | "subtitles_12" | "subtitles_16_thin" | "unlocked" | "volume_off" | "volume_min" | "volume_mid" | "volume_mid_16_thin" | "volume_max" | "wide_screen_on" | "wide_screen_off" | "zoom_out_v" | "zoom_out_h" | "zoom_in_v" | "zoom_in_h";
type PlayerSecondaryIconSize = 12 | 16 | 20 | 32;

type PlayerSecondaryIconProps = {
    name: PlayerSecondaryName;
    size?: PlayerSecondaryIconSize;
    className?: Text;
};

const playerSecondarySizeMap: Record<PlayerSecondaryName, PlayerSecondaryIconSize[]> = { airplay: [16, 20], airplay_off: [20], airplay_on_base: [16, 20], chromecast_off: [20], chromecast_on: [20], fullscreen: [16, 20], fullscreen_collapse: [16, 20], fullscreen_expand: [16, 20], googlecast: [16, 20], googlecast_on_base: [16, 20], horizontal_orientation_off: [20], horizontal_orientation_on: [20], locked: [16, 20], more_left: [16, 20], more_up: [16, 20], no_audio: [16], no_subtitles: [16], picture_in_picture: [16, 20], problem: [16, 20], series: [16, 20, 32], settings: [16, 20], speed: [16, 20], subtitles: [16, 20], subtitles_solid: [16, 20], subtitles_12: [12], subtitles_16_thin: [16], unlocked: [16, 20], volume_off: [16, 20], volume_min: [16, 20], volume_mid: [16, 20], volume_mid_16_thin: [16], volume_max: [16, 20], wide_screen_on: [20], wide_screen_off: [20], zoom_out_v: [16, 20], zoom_out_h: [16, 20], zoom_in_v: [16, 20], zoom_in_h: [16, 20] };
const playerSecondaryAssetOverrides: Partial<Record<PlayerSecondaryName, string>> = { "subtitles_12": "/asset-manager/ivi/ios/files/images/icons/player_subtitles_12.svg", "subtitles_16_thin": "/asset-manager/ivi/ios/files/images/icons/player_subtitles_16_thin.svg", "volume_mid_16_thin": "/asset-manager/ivi/ios/files/images/icons/player_volume_mid_16_thin.svg" };

/**
 * Part, not a section. A secondary player glyph: settings, subtitles, volume, cast or screen mode; not play or pause.
 * Use it for the controls around playback. Do not choose it when the screen needs play or pause.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Settings · 20 — <PlayerSecondaryIcon name="settings" size={20} />.
 * - Default size · 16 — <PlayerSecondaryIcon name="volume_max" />.
 * - Asset override · subtitles 12 — <PlayerSecondaryIcon name="subtitles_12" size={12} />.
 * @labels ivi, icon
 */
const PlayerSecondaryIcon = ({ name, size = 16, className }: PlayerSecondaryIconProps) => {
    const availableSizes = playerSecondarySizeMap[name];
    let actualSize: PlayerSecondaryIconSize = size;
    if (!availableSizes.includes(size)) actualSize = availableSizes[0] ?? size;
    const src = playerSecondaryAssetOverrides[name] ?? `/asset-manager/ivi/ios/files/images/icons/player_${name}_${actualSize}.svg`;
    return <IconAsset src={src} label={name} size={actualSize} className={className} />;
};

export const playerSecondaryIconMeta = {
    name: { label: 'Control' },
    size: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<PlayerSecondaryIconProps>;

export const playerSecondaryIconVariants = [
    { name: 'Settings · 20', element: <PlayerSecondaryIcon name="settings" size={20} /> },
    { name: 'Subtitles · 20', element: <PlayerSecondaryIcon name="subtitles" size={20} /> },
    { name: 'Default size · 16', element: <PlayerSecondaryIcon name="volume_max" /> },
    { name: 'Asset override · subtitles 12', element: <PlayerSecondaryIcon name="subtitles_12" size={12} /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: PlayerSecondaryName[] = ['settings', 'subtitles', 'speed', 'airplay', 'googlecast', 'fullscreen', 'picture_in_picture', 'locked', 'volume_off', 'volume_mid', 'volume_max', 'series'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Controls · 16px (default)</span>
            <div className="grid grid-cols-4 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <PlayerSecondaryIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Asset overrides · thin / 12px</span>
            <div className="flex flex-wrap items-center gap-3">
                <PlayerSecondaryIcon name="subtitles_12" size={12} />
                <PlayerSecondaryIcon name="subtitles_16_thin" />
                <PlayerSecondaryIcon name="volume_mid_16_thin" />
            </div>
        </div>
    </div>
);

export { PlayerSecondaryIcon };
export { Preview as PlayerSecondaryIconPreview };
