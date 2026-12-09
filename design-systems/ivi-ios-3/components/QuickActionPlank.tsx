import { useState } from 'react';
import type { ReactNode } from 'react';
import { PaymentIcon } from './PaymentIcon';
import type { ComponentVariants, ImagePath, PropMeta, Text } from './types';

type QuickActionPlankAssetType = 'empty' | 'vector' | 'raster';
type QuickActionPlankState = 'idle' | 'pressed' | 'disabled';

type QuickActionPlankProps = {
    title?: Text;
    subtitle?: Text;
    assetType?: QuickActionPlankAssetType;
    icon?: ReactNode;
    imageSrc?: ImagePath;
    imageAlt?: Text;
    state?: QuickActionPlankState;
    onClick?: () => void;
    fullWidth?: boolean;
    className?: Text;
};

const WIDTH_CLASS: Record<QuickActionPlankAssetType, string> = {
    empty: 'w-quick-action-plank-empty',
    vector: 'w-quick-action-plank-vector',
    raster: 'w-quick-action-plank-raster',
};

// The raster image sits in the right gutter, so the copy keeps clear of it.
const INSET_CLASS: Record<QuickActionPlankAssetType, string> = {
    empty: 'pr-3',
    vector: 'pr-3',
    raster: 'pr-quick-action-plank-raster-inset',
};

const SUBTITLE_INSET_CLASS: Record<QuickActionPlankAssetType, string> = {
    empty: '',
    vector: 'pr-10',
    raster: '',
};

const STATE_CLASS: Record<QuickActionPlankState, string> = {
    idle: 'bg-surface-base-plate',
    pressed: 'scale-92 bg-surface-base-elevated',
    disabled: 'bg-surface-base-plate',
};

const SUBTITLE_STATE_CLASS: Record<QuickActionPlankState, string> = {
    idle: 'text-text-base-secondary group-active:text-text-base-primary',
    pressed: 'text-text-base-primary',
    disabled: 'text-text-base-primary',
};

/**
 * Part, not a section. One quick-action plank, plain, with an icon, or with a picture breaking the top edge; not the grid.
 * Do not confuse it with QuickActionGrid or with an ordinary Button.
 * Copy one of these:
 * - Empty · with subtitle — <QuickActionPlank />.
 * - Vector · QR code — <QuickActionPlank assetType="vector" />.
 * - Vector · custom icon — <QuickActionPlank assetType="vector" icon={<PaymentIcon name="gift" size={32} color="currentColor" />} />.
 * - Raster — <QuickActionPlank assetType="raster" title="Быстрое действие" subtitle="Краткое описание быстрого действия" imageSrc="/asset-manager/ivi/ios/files/images/gift.png" imageAlt="Подарок" />.
 * - Disabled — <QuickActionPlank state="disabled" />.
 * - Full width — <QuickActionPlank fullWidth />.
 * @labels ivi, component
 */
const QuickActionPlank = ({
    title = 'Быстрое действие',
    subtitle,
    assetType = 'empty',
    icon,
    imageSrc,
    imageAlt = '',
    state = 'idle',
    onClick,
    fullWidth = false,
    className = '',
}: QuickActionPlankProps) => (
    <button
        type="button"
        onClick={onClick}
        disabled={state === 'disabled'}
        className={[
            'group relative flex min-h-quick-action-plank-min-h min-w-0 max-w-full shrink-0 cursor-pointer flex-col items-start overflow-visible rounded-lg border-0 pt-4 pb-6 pl-3 text-left font-sans text-text-base-primary transition motion-reduce:transition-none',
            'active:enabled:scale-92 active:enabled:bg-surface-base-elevated disabled:cursor-default disabled:opacity-48',
            'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-base-primary',
            fullWidth ? 'w-full' : WIDTH_CLASS[assetType],
            INSET_CLASS[assetType],
            STATE_CLASS[state],
            className,
        ].join(' ')}
    >
        <span className="flex w-full min-w-0 flex-col gap-1 wrap-anywhere">
            <span className="text-body font-medium">{title}</span>
            {subtitle && (
                <span className={`text-caption font-regular ${SUBTITLE_INSET_CLASS[assetType]} ${SUBTITLE_STATE_CLASS[state]}`}>
                    {subtitle}
                </span>
            )}
        </span>
        {assetType === 'vector' && (
            <span className="pointer-events-none absolute right-3 bottom-3 flex size-8 items-center justify-center" aria-hidden="true">
                {icon !== undefined ? (
                    icon
                ) : (
                    <PaymentIcon name="qr_code" size={32} color="currentColor" className="text-text-base-secondary" />
                )}
            </span>
        )}
        {assetType === 'raster' && imageSrc && (
            <img
                className="pointer-events-none absolute -top-6 right-0 block size-quick-action-plank-image object-contain"
                src={imageSrc}
                alt={imageAlt}
            />
        )}
    </button>
);

export const quickActionPlankMeta = {
    subtitle: { hideable: true },
    icon: { hidden: true },
    imageSrc: { hideable: true, label: 'Image' },
    imageAlt: { hideable: true },
    onClick: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<QuickActionPlankProps>;

export const quickActionPlankVariants = [
    {
        name: 'Empty · with subtitle',
        element: <QuickActionPlank title="Быстрое действие" subtitle="Краткое описание быстрого действия" />,
    },
    {
        name: 'Vector · QR code',
        element: <QuickActionPlank assetType="vector" title="Вход по коду" subtitle="Подключить устройство" />,
    },
    {
        name: 'Vector · custom icon',
        element: (
            <QuickActionPlank
                assetType="vector"
                title="Подарить подписку"
                subtitle="Выберите подарок"
                icon={<PaymentIcon name="gift" size={32} color="currentColor" className="text-text-base-secondary" />}
            />
        ),
    },
    {
        name: 'Raster',
        element: (
            <QuickActionPlank
                assetType="raster"
                title="Быстрое действие"
                subtitle="Краткое описание быстрого действия"
                imageSrc="/asset-manager/ivi/ios/files/images/gift.png"
                imageAlt="Подарок"
            />
        ),
    },
    {
        name: 'Pressed',
        element: <QuickActionPlank assetType="vector" state="pressed" title="Быстрое действие" subtitle="Краткое описание" />,
    },
    {
        name: 'Disabled',
        element: <QuickActionPlank state="disabled" title="Недоступно" subtitle="Действие сейчас недоступно" />,
    },
    { name: 'Full width', element: <QuickActionPlank fullWidth title="Поделиться подпиской" subtitle="4 человека могут смотреть вместе с вами" /> },
] satisfies ComponentVariants;

const PREVIEW_IMAGE = '/asset-manager/ivi/ios/files/images/gift.png';
const PREVIEW_ASSET_TYPES: QuickActionPlankAssetType[] = ['empty', 'vector', 'raster'];
const PREVIEW_STATES: QuickActionPlankState[] = ['idle', 'pressed', 'disabled'];

const Preview = () => {
    const [message, setMessage] = useState('');
    return (
        <div className="grid gap-8 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <h3 className="m-0 text-body-l font-medium text-text-base-secondary">QuickActionPlank · App · все 9 вариантов Figma</h3>
            {PREVIEW_ASSET_TYPES.map((assetType) => (
                <section key={assetType} className="grid gap-6">
                    <h3 className="m-0 text-body-l font-medium text-text-base-secondary">{assetType}</h3>
                    <div className="grid items-start gap-8 tablet:grid-cols-3">
                        {PREVIEW_STATES.map((state) => (
                            <section key={state} className="grid min-w-0 content-start gap-3" data-preview-case={`${assetType}/${state}`}>
                                <p className="m-0 text-caption font-regular text-text-base-tertiary wrap-anywhere">
                                    {assetType} · {state}
                                </p>
                                <div className="pt-6">
                                    <QuickActionPlank
                                        assetType={assetType}
                                        state={state}
                                        title="Быстрое действие"
                                        subtitle="Краткое описание быстрого действия"
                                        imageSrc={PREVIEW_IMAGE}
                                        imageAlt="Подарок"
                                        onClick={() => setMessage(`${assetType} · ${state}`)}
                                    />
                                </div>
                            </section>
                        ))}
                    </div>
                </section>
            ))}
            <h3 className="m-0 text-body-l font-medium text-text-base-secondary">Дополнительные варианты</h3>
            <div className="grid items-start gap-8 tablet:grid-cols-3">
                {PREVIEW_ASSET_TYPES.flatMap((assetType) =>
                    [false, true].map((fullWidth) => (
                        <section
                            key={`${assetType}${fullWidth}`}
                            className="grid min-w-0 content-start gap-3"
                            data-preview-case={`${assetType}/no-subtitle/${fullWidth}`}
                        >
                            <p className="m-0 text-caption font-regular text-text-base-tertiary wrap-anywhere">
                                {assetType} · без описания · fullWidth={String(fullWidth)}
                            </p>
                            <div className="pt-6">
                                <QuickActionPlank
                                    assetType={assetType}
                                    fullWidth={fullWidth}
                                    title="Быстрое действие"
                                    imageSrc={PREVIEW_IMAGE}
                                    imageAlt="Подарок"
                                    onClick={() => setMessage('Без описания')}
                                />
                            </div>
                        </section>
                    )),
                )}
                <section className="grid min-w-0 content-start gap-3" data-preview-case="vector/custom">
                    <p className="m-0 text-caption font-regular text-text-base-tertiary wrap-anywhere">
                        Свой векторный слот · PaymentIcon из DS
                    </p>
                    <div className="pt-6">
                        <QuickActionPlank
                            assetType="vector"
                            title="Подарить подписку"
                            subtitle="Выберите подарок"
                            icon={<PaymentIcon name="gift" size={32} color="currentColor" className="text-text-base-secondary" />}
                            onClick={() => setMessage('Подарить подписку')}
                        />
                    </div>
                </section>
            </div>
            <p role="status" className="m-0 text-caption font-regular text-text-base-tertiary">
                {message ? `Нажато: ${message}` : 'Примеры можно нажимать.'}
            </p>
        </div>
    );
};

export { QuickActionPlank };
export { Preview as QuickActionPlankPreview };
