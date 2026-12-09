import { useState, type KeyboardEventHandler } from 'react';
import { Avatar } from './Avatar';
import { BlockHeader } from './BlockHeader';
import type { ComponentVariants, ImagePath, PropMeta, Text } from './types';

type AvatarPillarSize = 44 | 56 | 72;
type AvatarPillarShape = 'rounded' | 'circle';

type AvatarPillarProps = {
    title: Text;
    imageSrc?: ImagePath;
    letter?: Text;
    size?: AvatarPillarSize;
    shape?: AvatarPillarShape;
    selected?: boolean;
    enabled?: boolean;
    pressed?: boolean;
    selectionMode?: 'toggle' | 'single';
    value?: Text;
    onClick?: () => void;
    onKeyDown?: KeyboardEventHandler<HTMLButtonElement>;
    tabIndex?: number;
    className?: Text;
};

const AVATAR_SIZE = { 44: 'esprit', 56: 'eros', 72: 'sheza' } as const;

const WIDTH_CLASS: Record<AvatarPillarSize, string> = {
    44: 'w-avatar-pillar-small',
    56: 'w-avatar-pillar-medium',
    72: 'w-avatar-pillar-large',
};

const FRAME_SIZE_CLASS: Record<AvatarPillarSize, string> = {
    44: 'size-11',
    56: 'size-14',
    72: 'size-18',
};

// The frame and the Avatar inside it share one radius; the selection ring sits 4px outside it.
const SHAPE_CLASS: Record<AvatarPillarShape, Record<AvatarPillarSize, string>> = {
    rounded: {
        44: 'rounded-md *:rounded-md after:rounded-lg',
        56: 'rounded-lg *:rounded-lg after:rounded-avatar-pillar-ring',
        72: 'rounded-lg *:rounded-lg after:rounded-avatar-pillar-ring',
    },
    circle: {
        44: 'rounded-full *:rounded-full after:rounded-full',
        56: 'rounded-full *:rounded-full after:rounded-full',
        72: 'rounded-full *:rounded-full after:rounded-full',
    },
};

const SELECTED_FRAME_CLASS =
    'after:pointer-events-none after:absolute after:-inset-1 after:border-2 after:border-solid after:border-text-base-primary';

/**
 * Part, not a section. One selectable avatar with a caption under it, for an app icon or an account; not the whole picker.
 * AppIconPicker is built from these tiles. Do not place the whole picker, and do not use a captionless Avatar.
 * Copy one of these:
 * - Idle — <AvatarPillar title="Основная" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png" />.
 * - Selected — <AvatarPillar title="Выбран" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png" selected />.
 * - Disabled — <AvatarPillar title="Недоступен" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png" enabled={false} />.
 * - Circle · letter · 72 — <AvatarPillar title="Анна" letter="А" size={72} shape="circle" selected />.
 * - Small · 44 — <AvatarPillar title="Потемнее" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png" size={44} />.
 * - Without image — <AvatarPillar title="Без изображения" />.
 * @labels ivi, component
 */
const AvatarPillar = ({
    title,
    imageSrc,
    letter,
    size = 56,
    shape = 'rounded',
    selected = false,
    enabled = true,
    pressed = false,
    selectionMode = 'toggle',
    value,
    onClick,
    onKeyDown,
    tabIndex = 0,
    className = '',
}: AvatarPillarProps) => (
    <button
        type="button"
        value={value}
        data-value={value}
        role={selectionMode === 'single' ? 'radio' : undefined}
        aria-checked={selectionMode === 'single' ? selected : undefined}
        aria-pressed={selectionMode === 'toggle' ? selected : undefined}
        aria-label={title}
        title={title}
        disabled={!enabled}
        tabIndex={enabled ? tabIndex : -1}
        onClick={() => {
            if (enabled) onClick?.();
        }}
        onKeyDown={(event) => {
            if (enabled) onKeyDown?.(event);
        }}
        className={`group tap-highlight-transparent flex min-w-0 flex-none cursor-pointer appearance-none flex-col items-center gap-3 border-0 bg-transparent p-0 font-sans focus-visible:outline-none disabled:cursor-default disabled:opacity-48 ${WIDTH_CLASS[size]} ${selected ? 'text-text-base-primary' : 'text-text-base-tertiary'} ${className}`}
    >
        <span
            className={`relative block flex-none transition-transform duration-120 ease-out group-active:scale-96 motion-reduce:transition-none *:overflow-hidden ${FRAME_SIZE_CLASS[size]} ${SHAPE_CLASS[shape][size]} ${selected ? SELECTED_FRAME_CLASS : ''} ${pressed && enabled ? 'scale-96' : ''} ${!imageSrc && !letter ? 'bg-surface-base-plate' : ''}`}
        >
            <Avatar size={AVATAR_SIZE[size]} imageSrc={imageSrc} letter={letter} fallbackImageSrc="" alt="" />
        </span>
        <span className="w-full truncate text-center text-caption font-medium group-focus-visible:underline group-focus-visible:underline-offset-3">
            {title}
        </span>
    </button>
);

export const avatarPillarMeta = {
    title: { label: 'Caption' },
    imageSrc: { hideable: true },
    letter: { hideable: true },
    value: { hidden: true },
    onClick: { hidden: true },
    onKeyDown: { hidden: true },
    tabIndex: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<AvatarPillarProps>;

export const avatarPillarVariants = [
    {
        name: 'Idle',
        element: <AvatarPillar title="Основная" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png" />,
    },
    {
        name: 'Selected',
        element: (
            <AvatarPillar title="Выбран" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png" selected />
        ),
    },
    {
        name: 'Pressed',
        element: (
            <AvatarPillar title="Нажат" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png" pressed />
        ),
    },
    {
        name: 'Disabled',
        element: (
            <AvatarPillar
                title="Недоступен"
                imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png"
                enabled={false}
            />
        ),
    },
    { name: 'Circle · letter · 72', element: <AvatarPillar title="Анна" letter="А" size={72} shape="circle" selected /> },
    { name: 'Small · 44', element: <AvatarPillar title="Потемнее" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png" size={44} /> },
    { name: 'Without image', element: <AvatarPillar title="Без изображения" /> },
] satisfies ComponentVariants;

const PREVIEW_ICON = '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png';
const PREVIEW_SIZES = [44, 56, 72] as const;

const PreviewShapeRow = ({ circle }: { circle: boolean }) => (
    <div className="flex flex-col gap-4">
        <BlockHeader header={circle ? 'Круглые · 44 / 56 / 72' : 'Скруглённые · 44 / 56 / 72'} size="elkas" />
        <div className="flex flex-wrap items-start gap-x-4 gap-y-6 p-1">
            {PREVIEW_SIZES.map((size) => (
                <AvatarPillar
                    key={size}
                    title={size + ' px'}
                    size={size}
                    shape={circle ? 'circle' : undefined}
                    imageSrc={circle ? undefined : PREVIEW_ICON}
                    letter={circle ? 'А' : undefined}
                    selected
                />
            ))}
        </div>
    </div>
);

const Preview = () => {
    const [selected, setSelected] = useState('primary');
    return (
        <div className="box-border flex max-w-full flex-col gap-6 bg-surface-base-page p-6">
            <BlockHeader header="AvatarPillar · размеры и формы" size="section" />
            <PreviewShapeRow circle={false} />
            <PreviewShapeRow circle />
            <BlockHeader header="Состояния" size="section" />
            <div className="flex flex-wrap items-start gap-x-4 gap-y-6 p-1">
                <AvatarPillar title="Обычный" imageSrc={PREVIEW_ICON} />
                <AvatarPillar title="Выбран" imageSrc={PREVIEW_ICON} selected />
                <AvatarPillar title="Нажат" imageSrc={PREVIEW_ICON} pressed />
                <AvatarPillar title="Недоступен" imageSrc={PREVIEW_ICON} enabled={false} />
                <AvatarPillar title="Выбран, недоступен" imageSrc={PREVIEW_ICON} selected enabled={false} />
            </div>
            <BlockHeader header="Контент" size="section" />
            <div className="flex flex-wrap items-start gap-x-4 gap-y-6 p-1">
                <AvatarPillar title="Очень длинная подпись" imageSrc={PREVIEW_ICON} />
                <AvatarPillar title="Буква" letter="А" />
                <AvatarPillar title="Без изображения" />
            </div>
            <BlockHeader header="Выбор одного варианта" size="section" />
            <div className="flex flex-wrap items-start gap-x-4 gap-y-6 p-1" role="radiogroup" aria-label="Пример выбора иконки">
                <AvatarPillar
                    title="Основная"
                    imageSrc={PREVIEW_ICON}
                    value="primary"
                    selectionMode="single"
                    selected={selected === 'primary'}
                    onClick={() => setSelected('primary')}
                />
                <AvatarPillar
                    title="Потемнее"
                    imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png"
                    value="dark"
                    selectionMode="single"
                    selected={selected === 'dark'}
                    onClick={() => setSelected('dark')}
                />
            </div>
        </div>
    );
};

export { AvatarPillar };
export { Preview as AvatarPillarPreview };
