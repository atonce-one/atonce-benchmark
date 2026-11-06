import { createElement } from 'react';
import { cssUrl, runtimeVars } from './runtime';

/** Every size any icon family supports; each family narrows it with its own union. */
export type IconAssetSize = 8 | 12 | 16 | 20 | 24 | 32 | 40 | 56 | 64 | 72;

/** `natural` keeps the artwork's intrinsic size inside the box; `fill` stretches it to the box. */
export type IconAssetFit = 'natural' | 'fill';

type IconAssetProps = {
    src: string;
    label: string;
    size: IconAssetSize;
    color?: string;
    fit?: IconAssetFit;
    imageClassName?: string;
    className?: string;
};

const SIZE_CLASS: Record<IconAssetSize, string> = {
    8: 'size-2',
    12: 'size-3',
    16: 'size-4',
    20: 'size-5',
    24: 'size-6',
    32: 'size-8',
    40: 'size-10',
    56: 'size-14',
    64: 'size-16',
    72: 'size-18',
};

const FIT_CLASS: Record<IconAssetFit, string> = {
    natural: 'h-auto max-h-full w-auto max-w-full',
    fill: 'size-full object-contain',
};

/**
 * Shared markup of the typed icon families: a fixed-size box holding the asset as an image, or,
 * when `color` is set, as a mask filled with that colour (`currentColor` takes the box's text colour).
 */
export const IconAsset = ({ src, label, size, color, fit = 'natural', imageClassName = '', className = '' }: IconAssetProps) =>
    createElement(
        'span',
        { className: ['inline-flex shrink-0 items-center justify-center', SIZE_CLASS[size], className].join(' ') },
        color
            ? createElement('span', {
                role: 'img',
                'aria-label': label,
                className: 'block size-full mask-runtime-image bg-runtime-color',
                style: runtimeVars({ image: cssUrl(src), color }),
            })
            : createElement('img', { src, alt: label, className: [FIT_CLASS[fit], imageClassName].join(' ') }),
    );
