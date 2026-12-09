import { useEffect, useState, type ReactNode } from 'react';
import { ButtonLoader } from './ButtonLoader';
import { DefaultIcon } from './DefaultIcon';
import { SymbolIcon } from './SymbolIcon';
import { runtimeVars } from './internal/runtime';
import type { Color, ComponentVariants, ImagePath, PropMeta, Text } from './types';

type AvatarSizeCodename =
    | 'raffle'
    | 'rona'
    | 'cloven'
    | 'sheza'
    | 'eros'
    | 'kira'
    | 'esprit'
    | 'toric'
    | 'dolby'
    | 'snowey'
    | 'athena'
    | 'lugano'
    | 'raven'
    | 'gatsby'
    | 'essen'
    | 'flare';

type AvatarProps = {
    loading?: 'eager' | 'lazy';
    alt?: Text;
    fallbackImageSrc?: ImagePath;
    size?: AvatarSize;
    imageSrc?: ImagePath;
    letter?: Text;
    letterColor?: Color;
    name?: Text;
    hasSelectOverlay?: boolean;
    hasEditOverlay?: boolean;
    hasLoadingOverlay?: boolean;
    className?: Text;
};

const SIZE_CLASS: Record<AvatarSizeCodename, string> = {
    raffle: 'size-avatar-152',
    rona: 'size-avatar-124',
    cloven: 'size-avatar-88',
    sheza: 'size-18',
    eros: 'size-14',
    kira: 'size-12',
    esprit: 'size-11',
    toric: 'size-10',
    dolby: 'size-9',
    snowey: 'size-8',
    athena: 'size-6',
    lugano: 'size-5',
    raven: 'size-avatar-124',
    gatsby: 'size-avatar-88',
    essen: 'size-20',
    flare: 'size-18',
};

// Every layer (image, initial, overlays) carries the shape; the root stays unclipped for the name badge shadow.
const RADIUS_CLASS: Record<AvatarSizeCodename, string> = {
    raffle: 'rounded-avatar-32',
    rona: 'rounded-avatar-24',
    cloven: 'rounded-avatar-20',
    sheza: 'rounded-lg',
    eros: 'rounded-md',
    kira: 'rounded-md',
    esprit: 'rounded-md',
    toric: 'rounded-avatar-8',
    dolby: 'rounded-avatar-8',
    snowey: 'rounded-avatar-8',
    athena: 'rounded-avatar-6',
    lugano: 'rounded-sm',
    raven: 'rounded-full',
    gatsby: 'rounded-full',
    essen: 'rounded-full',
    flare: 'rounded-full',
};

const LETTER_CLASS: Record<AvatarSizeCodename, string> = {
    raffle: 'text-hero',
    rona: 'text-display',
    cloven: 'text-title-xl',
    sheza: 'text-title-l',
    eros: 'text-title-m',
    kira: 'text-title-s',
    esprit: 'text-subtitle',
    toric: 'text-subtitle',
    dolby: 'text-body',
    snowey: 'text-body',
    athena: 'text-caption',
    lugano: 'text-micro',
    raven: 'text-display',
    gatsby: 'text-title-xl',
    essen: 'text-title-xl',
    flare: 'text-title-l',
};

const CHECK_CLASS: Record<AvatarSizeCodename, string> = {
    raffle: 'size-8',
    rona: 'size-8',
    cloven: 'size-8',
    sheza: 'size-5',
    eros: 'size-5',
    kira: 'size-5',
    esprit: 'size-4',
    toric: 'size-4',
    dolby: 'size-4',
    snowey: 'size-4',
    athena: 'size-4',
    lugano: 'size-4',
    raven: 'size-8',
    gatsby: 'size-8',
    essen: 'size-8',
    flare: 'size-5',
};

const AVATAR_SIZE_CODENAME = {
    'rounded-152': 'raffle',
    'rounded-124': 'rona',
    'rounded-88': 'cloven',
    'rounded-72': 'sheza',
    'rounded-56': 'eros',
    'rounded-48': 'kira',
    'rounded-44': 'esprit',
    'rounded-40': 'toric',
    'rounded-36': 'dolby',
    'rounded-32': 'snowey',
    'rounded-24': 'athena',
    'rounded-20': 'lugano',
    'circle-124': 'raven',
    'circle-88': 'gatsby',
    'circle-80': 'essen',
    'circle-72': 'flare',
} as const satisfies Record<string, AvatarSizeCodename>;

type AvatarSizeName = keyof typeof AVATAR_SIZE_CODENAME;
type AvatarSize = AvatarSizeName | AvatarSizeCodename;

const toAvatarSizeCodename = (value: AvatarSize): AvatarSizeCodename =>
    value in AVATAR_SIZE_CODENAME ? AVATAR_SIZE_CODENAME[value as AvatarSizeName] : (value as AvatarSizeCodename);

/**
 * Part, not a section. One round photo or initial, with an optional select, edit or loading overlay; not a group and not a captioned picker tile.
 * One circle, used in a header, a cell or a group. Do not confuse it with AvatarGroup or with AvatarPillar, which has a caption under the circle.
 * Sizes (shape and pixel size): rounded-152, rounded-124, rounded-88, rounded-72, rounded-56, rounded-48, rounded-44, rounded-40, rounded-36, rounded-32, rounded-24, rounded-20, circle-124, circle-88, circle-80, circle-72. Older codenames still work: raffle = rounded-152, rona = rounded-124, cloven = rounded-88, sheza = rounded-72, eros = rounded-56, kira = rounded-48, esprit = rounded-44, toric = rounded-40, dolby = rounded-36, snowey = rounded-32, athena = rounded-24, lugano = rounded-20, raven = circle-124, gatsby = circle-88, essen = circle-80, flare = circle-72.
 * Copy one of these:
 * - Photo · rounded-88 — <Avatar size="rounded-88" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
 * - Initial · rounded-72 — <Avatar size="rounded-72" />.
 * - Initial · brand colour — <Avatar size="rounded-56" letterColor="#f30745" />.
 * - Circle · circle-88 — <Avatar size="circle-88" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
 * - Selected — <Avatar size="rounded-88" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" hasSelectOverlay />.
 * - Edit — <Avatar size="rounded-88" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" hasEditOverlay />.
 * - Loading — <Avatar size="rounded-88" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" hasLoadingOverlay />.
 * - Name badge — <Avatar size="rounded-124" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" name="Жанна" />.
 * @labels ivi, component
 */
const Avatar = ({
    loading = 'eager',
    alt = '',
    fallbackImageSrc = '/asset-manager/ivi/ios/files/images/person-photo.webp',
    size: sizeProp = 'rounded-152',
    imageSrc,
    letter,
    letterColor,
    name,
    hasSelectOverlay = false,
    hasEditOverlay = false,
    hasLoadingOverlay = false,
    className = '',
}: AvatarProps) => {
    const size = toAvatarSizeCodename(sizeProp);
    const hasText = !!letter && !imageSrc;
    const hasTextBadge = !!name;
    const radius = RADIUS_CLASS[size];
    const layer = `absolute inset-0 ${radius}`;
    const resolvedImageSrc = imageSrc || fallbackImageSrc;
    const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);
    const imageFailed = !!resolvedImageSrc && failedImageSrc === resolvedImageSrc;
    useEffect(() => {
        setFailedImageSrc(null);
    }, [resolvedImageSrc]);

    return (
        <div className={`relative shrink-0 ${SIZE_CLASS[size]} ${className}`}>
            {hasText ? (
                <div
                    className={`${layer} flex items-center justify-center ${letterColor ? 'bg-runtime-color' : 'bg-surface-success-primary'}`}
                    style={runtimeVars({ color: letterColor })}
                >
                    <span className={`text-center font-sans font-bold text-text-base-primary ${LETTER_CLASS[size]}`}>
                        {letter}
                    </span>
                </div>
            ) : (
                <div className={`${layer} overflow-hidden`}>
                    {resolvedImageSrc &&
                        (imageFailed ? (
                            <div
                                className="flex size-full items-center justify-center bg-surface-base-plate"
                                role={alt ? 'img' : undefined}
                                aria-label={alt || undefined}
                            >
                                <span aria-hidden="true" className="size-1/2">
                                    <DefaultIcon
                                        name="person"
                                        size={16}
                                        color="currentColor"
                                        className="size-full text-icon-base-primary opacity-56"
                                    />
                                </span>
                            </div>
                        ) : (
                            <img
                                loading={loading}
                                src={resolvedImageSrc}
                                alt={alt}
                                className={`block size-full object-cover ${radius}`}
                                decoding="async"
                                onError={() => setFailedImageSrc(resolvedImageSrc)}
                            />
                        ))}
                </div>
            )}

            {hasSelectOverlay && (
                <>
                    <div className={`${layer} bg-avatar-overlay-bg`} />
                    <div className={`${layer} flex items-center justify-center`}>
                        <SymbolIcon
                            name="check"
                            size={16}
                            color="currentColor"
                            className={`shrink-0 text-icon-base-primary ${CHECK_CLASS[size]}`}
                        />
                    </div>
                </>
            )}

            {hasEditOverlay && (
                <div className={`${layer} flex items-end justify-center bg-avatar-edit-overlay`}>
                    <DefaultIcon name="edit" size={16} color="currentColor" className="mb-4 size-4 shrink-0 text-icon-base-primary" />
                </div>
            )}

            {hasLoadingOverlay && (
                <>
                    <div className={`${layer} bg-avatar-overlay-bg`} />
                    <div className={`${layer} flex items-center justify-center`}>
                        <ButtonLoader size={16} className="size-4 shrink-0 text-icon-base-primary" />
                    </div>
                </>
            )}

            {hasTextBadge && (
                <div className="absolute bottom-2 left-1/2 flex max-w-avatar-badge -translate-x-1/2 items-center justify-center overflow-hidden rounded-avatar-badge bg-avatar-name-badge-bg px-2 py-0.5 text-ellipsis whitespace-nowrap shadow-avatar-name-badge">
                    <span className="overflow-hidden text-center font-sans text-caption font-bold text-ellipsis text-avatar-name-badge-text">
                        {name}
                    </span>
                </div>
            )}
        </div>
    );
};

export const avatarMeta = {
    loading: { hidden: true },
    alt: { hidden: true },
    fallbackImageSrc: { hidden: true },
    className: { hidden: true },
    imageSrc: { hideable: true },
    letter: { hideable: true },
    name: { hideable: true },
    hasSelectOverlay: { hideable: true, label: 'Selected' },
    hasEditOverlay: { hideable: true, label: 'Edit' },
    hasLoadingOverlay: { hideable: true, label: 'Loading' },
    letterColor: { label: 'Initial colour' },
} satisfies PropMeta<AvatarProps>;

export const avatarVariants = [
    {
        name: 'Photo · cloven',
        element: <Avatar size="cloven" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" />,
    },
    { name: 'Initial · sheza', element: <Avatar size="sheza" letter="М" /> },
    { name: 'Initial · brand colour', element: <Avatar size="eros" letter="А" letterColor="#f30745" /> },
    {
        name: 'Circle · gatsby',
        element: <Avatar size="gatsby" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" />,
    },
    {
        name: 'Selected',
        element: (
            <Avatar
                size="cloven"
                imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png"
                hasSelectOverlay
            />
        ),
    },
    {
        name: 'Edit',
        element: (
            <Avatar
                size="cloven"
                imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png"
                hasEditOverlay
            />
        ),
    },
    {
        name: 'Loading',
        element: (
            <Avatar
                size="cloven"
                imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png"
                hasLoadingOverlay
            />
        ),
    },
    {
        name: 'Name badge',
        element: (
            <Avatar
                size="rona"
                imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png"
                name="Жанна"
            />
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_PHOTO = '/asset-manager/ivi/ios/files/images/avatar-preview.png';

const PreviewGroup = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="font-sans text-callout leading-preview-label font-medium text-text-base-tertiary">{title}</span>
        <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-6">
        <PreviewGroup title="Image">
            <Avatar size="cloven" imageSrc={PREVIEW_PHOTO} />
            <Avatar size="sheza" imageSrc={PREVIEW_PHOTO} />
            <Avatar size="eros" imageSrc={PREVIEW_PHOTO} />
        </PreviewGroup>
        <PreviewGroup title="Initial">
            <Avatar size="cloven" letter="A" />
            <Avatar size="sheza" letter="B" letterColor="#f30745" />
            <Avatar size="eros" letter="C" letterColor="#00a5ff" />
        </PreviewGroup>
        <PreviewGroup title="Fully rounded">
            <Avatar size="gatsby" imageSrc={PREVIEW_PHOTO} />
            <Avatar size="essen" letter="D" letterColor="#a869f0" />
            <Avatar size="flare" imageSrc={PREVIEW_PHOTO} />
        </PreviewGroup>
        <PreviewGroup title="Overlays">
            <Avatar size="cloven" imageSrc={PREVIEW_PHOTO} hasSelectOverlay />
            <Avatar size="cloven" imageSrc={PREVIEW_PHOTO} hasEditOverlay />
            <Avatar size="cloven" imageSrc={PREVIEW_PHOTO} hasLoadingOverlay />
        </PreviewGroup>
        <PreviewGroup title="Name badge">
            <Avatar size="rona" imageSrc={PREVIEW_PHOTO} name="Жанна" />
            <Avatar size="cloven" letter="М" name="Максим" />
        </PreviewGroup>
    </div>
);

export { Avatar };
export { Preview as AvatarPreview };
