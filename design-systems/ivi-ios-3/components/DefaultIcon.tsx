import { IconAsset } from './internal/icon-asset';
import type { Color, ComponentVariants, PropMeta, Text } from './types';

export type DefaultIconName = "audio" | "about" | "attach" | "avatar" | "back_stb" | "burger" | "catalog" | "catalog_add" | "certificate" | "clock" | "close_circle" | "collection" | "content_actions" | "copy" | "delete" | "developer" | "download" | "edit" | "edit_avatar" | "email" | "epg" | "exit" | "external_link" | "favorite" | "favorite_remove" | "filter" | "fragment" | "help" | "hide" | "home" | "list" | "lock" | "marathon" | "marathon_off" | "menu" | "more" | "multiseries" | "on_air" | "person" | "pull" | "pull_solid" | "referral" | "refresh" | "search" | "search_catalog" | "see_all" | "serials" | "settings" | "share" | "show" | "signin" | "similar" | "sort" | "support" | "tech_questions" | "tv_channels" | "user_add" | "user_adult" | "user_kid" | "voice_search" | "voice_search_solid" | "wreath_left" | "wreath_right";
type DefaultIconSize = 8 | 12 | 16 | 20 | 32 | 40 | 56 | 64 | 72;
type CloseCircleBg = "light" | "dark";

type DefaultIconProps = {
    color?: Color;
    name: DefaultIconName;
    size?: DefaultIconSize;
    bg?: CloseCircleBg;
    className?: Text;
};

const defaultSizeMap: Record<DefaultIconName, DefaultIconSize[]> = { audio: [20], about: [12, 16, 20, 32, 40, 56], attach: [16, 20, 32, 40, 56], avatar: [16, 20, 32, 40, 56], back_stb: [16, 20], burger: [16, 20], catalog: [16, 20, 32, 40, 56], catalog_add: [16, 20, 32, 40, 56], certificate: [16, 20, 32, 40, 56], clock: [12, 16, 20, 32, 40, 56, 64, 72], close_circle: [8, 12], collection: [16, 20, 32, 40, 56, 64, 72], content_actions: [16, 20], copy: [16, 20, 32, 40, 56], delete: [16, 20, 32, 40, 56], developer: [16, 20, 32], download: [12, 16, 20, 32, 40, 56, 72], edit: [16, 20, 32, 40, 56], edit_avatar: [16, 20, 32, 40, 56], email: [16, 20, 32, 40, 56], epg: [16, 20, 32, 40, 56], exit: [16, 20, 32, 40, 56, 72], external_link: [12, 16, 20, 32, 40, 56], favorite: [16, 20, 32, 40, 56], favorite_remove: [16, 20], filter: [16, 20, 32, 40, 56], fragment: [16, 20], help: [16, 20, 32, 40, 56], hide: [16, 20, 32, 40, 56], home: [16, 20, 32, 40, 56], list: [12], lock: [12, 16, 20, 32, 40, 56], marathon: [16, 20, 32, 40, 56], marathon_off: [16, 20, 32, 40, 56], menu: [16, 20, 32, 40, 56, 64, 72], more: [16, 20], multiseries: [12, 16, 20, 32, 40, 56], on_air: [16, 20], person: [16, 20, 32, 40, 56, 64, 72], pull: [16, 20, 32, 40, 56, 72], pull_solid: [16, 20], referral: [16, 20, 32, 40, 56, 72], refresh: [16, 20, 32, 40, 56], search: [16, 20, 32, 40, 56], search_catalog: [16, 20, 32, 40, 56, 72], see_all: [16], serials: [16, 20, 32, 40, 56, 64, 72], settings: [16, 20, 32, 40, 56], share: [12, 16, 20, 32, 40, 56, 72], show: [12, 16, 20, 32, 40, 56], signin: [16, 20, 32, 40, 56, 72], similar: [16, 20, 32, 40, 56], sort: [16, 20], support: [16, 20, 32, 40, 56], tech_questions: [16, 20, 32, 40, 56], tv_channels: [16, 20, 32, 40, 56], user_add: [16, 20, 32, 40, 56], user_adult: [16, 20, 32, 40, 56, 64, 72], user_kid: [16, 20, 32, 40, 56, 64, 72], voice_search: [16, 20, 32, 40, 56], voice_search_solid: [16, 20, 32, 40, 56], wreath_left: [16, 20, 32, 40, 56, 64, 72], wreath_right: [16, 20, 32, 40, 56, 64, 72] };

/**
 * Part, not a section. A general interface glyph (search, home, download, settings, account); not an arrow, a genre, or a player control.
 * Use it in the tab bar, a button or a cell. Icon is the same family. Do not pick an arrow, a genre or a player control instead.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Search · 20 — <DefaultIcon name="search" size={20} />.
 * - Default size · 16 — <DefaultIcon name="download" />.
 * - Large · 56 — <DefaultIcon name="person" size={56} />.
 * - Close circle · light — <DefaultIcon name="close_circle" size={12} bg="light" />.
 * - Tinted · tertiary — <DefaultIcon name="similar" size={32} color="currentColor" className="text-icon-base-tertiary" />.
 * @labels ivi, icon
 */
const DefaultIcon = ({ name, size = 16, bg = "light", className, color }: DefaultIconProps) => {
    const availableSizes = defaultSizeMap[name];
    let actualSize: DefaultIconSize = size;
    if (!availableSizes.includes(size)) actualSize = availableSizes[0] ?? size;
    let src: string;
    if (name === "audio") src = "/asset-manager/ivi/ios/files/images/audio.svg";
    else if (name === "wreath_right" && actualSize === 16) src = "/asset-manager/ivi/ios/files/images/icons/default_wreath_right_16.svg";
    else if (name === "close_circle") src = `/asset-manager/ivi/ios/files/images/icons/default_close_circle_${actualSize}_${bg}.svg`;
    else src = `/asset-manager/ivi/ios/files/images/icons/default_${name}_${actualSize}.svg`;
    return <IconAsset src={src} label={name} size={actualSize} color={color} className={className} />;
};

export const defaultIconMeta = {
    name: { label: 'Icon' },
    bg: { label: 'Close circle background' },
    size: { hidden: true },
    color: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<DefaultIconProps>;

export const defaultIconVariants = [
    { name: 'Search · 20', element: <DefaultIcon name="search" size={20} /> },
    { name: 'Home · 20', element: <DefaultIcon name="home" size={20} /> },
    { name: 'Default size · 16', element: <DefaultIcon name="download" /> },
    { name: 'Large · 56', element: <DefaultIcon name="person" size={56} /> },
    { name: 'Close circle · light', element: <DefaultIcon name="close_circle" size={12} bg="light" /> },
    { name: 'Tinted · tertiary', element: <DefaultIcon name="similar" size={32} color="currentColor" className="text-icon-base-tertiary" /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: DefaultIconName[] = ['search', 'home', 'menu', 'settings', 'download', 'share', 'favorite', 'filter', 'edit', 'delete', 'lock', 'clock', 'person', 'user_kid', 'support', 'exit'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Names · 16px (default)</span>
            <div className="grid grid-cols-4 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <DefaultIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Sizes · search</span>
            <div className="flex flex-wrap items-center gap-3">
                <DefaultIcon name="search" size={16} />
                <DefaultIcon name="search" size={20} />
                <DefaultIcon name="search" size={32} />
                <DefaultIcon name="search" size={40} />
                <DefaultIcon name="search" size={56} />
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Close circle · bg light / dark</span>
            <div className="flex flex-wrap items-center gap-3">
                <DefaultIcon name="close_circle" size={12} bg="light" />
                <DefaultIcon name="close_circle" size={12} bg="dark" />
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Tinted · currentColor (icon-base-tertiary / brand)</span>
            <div className="flex flex-wrap items-center gap-3">
                <DefaultIcon name="similar" size={32} color="currentColor" className="text-icon-base-tertiary" />
                <DefaultIcon name="favorite" size={32} color="currentColor" className="text-text-brand-primary" />
            </div>
        </div>
    </div>
);

export { DefaultIcon };
export { Preview as DefaultIconPreview };
