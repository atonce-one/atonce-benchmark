import { useState } from 'react';
import { Avatar } from './Avatar';
import { SymbolIcon } from './SymbolIcon';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type AvatarGroupItem = {
    id: Text;
    imageSrc?: ImagePath;
    letter?: Text;
    title?: Text;
};

type AvatarGroupSize = 24 | 32;
type AvatarGroupSurface = 'auto' | 'page' | 'plate';

type AvatarGroupProps = {
    items?: AvatarGroupItem[];
    emptySlots?: Range<0, 8>;
    maxVisible?: Range<1, 8>;
    size?: AvatarGroupSize;
    surface?: AvatarGroupSurface;
    showAdd?: boolean;
    enabled?: boolean;
    onAdd?: () => void;
    ariaLabel?: Text;
    className?: Text;
};

const GROUP_SIZE_CLASS: Record<AvatarGroupSize, string> = {
    24: '-space-x-avatar-group-overlap',
    32: '-space-x-3',
};

const CIRCLE_SIZE_CLASS: Record<AvatarGroupSize, string> = {
    24: 'size-6',
    32: 'size-8',
};

// The ring separates overlapping circles; it takes the host surface colour.
const RING_CLASS: Record<AvatarGroupSurface, string> = {
    auto: 'ring-avatar-group-ring-page',
    page: 'ring-avatar-group-ring-page',
    plate: 'ring-avatar-group-ring-plate',
};

const FILL_CLASS: Record<AvatarGroupSurface, string> = {
    auto: 'bg-avatar-group-fill-page group-active:bg-avatar-group-fill-pressed-page',
    page: 'bg-avatar-group-fill-page group-active:bg-avatar-group-fill-pressed-page',
    plate: 'bg-avatar-group-fill-plate group-active:bg-avatar-group-fill-pressed-plate',
};

/**
 * Part, not a section. A short overlap of round avatars for a family or group, with empty places and an optional add; not a cast row.
 * A short stack of overlapping circles for a family block. Do not use it in place of an Actors row.
 * Copy one of these:
 * - Empty places — <AvatarGroup emptySlots={3} showAdd />.
 * - Empty places · 32 — <AvatarGroup size={32} emptySlots={3} showAdd />.
 * - Members — <AvatarGroup items={[ {id: 'a', letter: 'А', title: 'Анна'}, {id: 'd', letter: 'Д', title: 'Денис'}, ]} showAdd />.
 * - Overflow counter — <AvatarGroup items={[ {id: '1', letter: 'А'}, {id: '2', letter: 'Б'}, {id: '3', letter: 'В'}, {id: '4', letter: 'Г'}, {id: '5', letter: 'Д'}, {id: '6', letter: 'Е'}, {id: '7', letter: 'Ж'}, ]} />.
 * - Add disabled — <AvatarGroup emptySlots={3} showAdd enabled={false} />.
 * @labels ivi, component
 */
const AvatarGroup = ({
    items = [],
    emptySlots = 0,
    maxVisible = 4,
    size = 24,
    surface = 'auto',
    showAdd = false,
    enabled = true,
    onAdd,
    ariaLabel = 'Участники семьи',
    className = '',
}: AvatarGroupProps) => {
    const limit = Number.isFinite(maxVisible) ? Math.max(1, Math.min(8, Math.floor(maxVisible))) : 4;
    const extra = Math.max(0, items.length - limit);
    const visible = items.slice(0, extra > 0 ? Math.max(0, limit - 1) : limit);
    const places = Math.min(
        Math.max(0, limit - visible.length - (extra > 0 ? 1 : 0)),
        Number.isFinite(emptySlots) ? Math.max(0, Math.floor(emptySlots)) : 0,
    );
    const circle = `relative flex flex-none items-center justify-center rounded-full ring-1 ${CIRCLE_SIZE_CLASS[size]} ${RING_CLASS[surface]}`;
    const fill = `flex size-full items-center justify-center overflow-hidden rounded-full ${FILL_CLASS[surface]}`;

    return (
        <div
            role="group"
            aria-label={ariaLabel}
            className={`isolate inline-flex shrink-0 items-center font-sans ${GROUP_SIZE_CLASS[size]} ${className}`}
        >
            {visible.map((item) => (
                <div key={item.id} className={`${circle} overflow-hidden`} title={item.title}>
                    <Avatar
                        size={size === 24 ? 'athena' : 'snowey'}
                        imageSrc={item.imageSrc}
                        letter={item.letter}
                        alt={item.title ?? ''}
                        fallbackImageSrc=""
                    />
                </div>
            ))}
            {Array.from({ length: places }, (_, index) => (
                <span key={`empty-${index}`} className={circle} aria-hidden="true">
                    <span className={fill} />
                </span>
            ))}
            {extra > 0 && (
                <span
                    className={`${circle} text-micro font-medium text-text-base-secondary`}
                    aria-label={`Ещё участников: ${items.length - visible.length}`}
                >
                    <span className={fill}>+{items.length - visible.length}</span>
                </span>
            )}
            {showAdd && (
                <button
                    type="button"
                    className={`${circle} group cursor-pointer text-text-base-secondary before:absolute before:inset-x-0 before:-inset-y-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-base-primary disabled:cursor-default`}
                    disabled={!enabled}
                    onClick={onAdd}
                    aria-label="Добавить участника"
                >
                    <span className={fill}>
                        <SymbolIcon name="add" size={12} color="currentColor" className="group-disabled:opacity-48" />
                    </span>
                </button>
            )}
        </div>
    );
};

export const avatarGroupMeta = {
    items: { label: 'Members' },
    emptySlots: { label: 'Empty places', hideable: true },
    maxVisible: { label: 'Visible circles' },
    surface: { label: 'Host surface' },
    showAdd: { label: 'Add button', hideable: true },
    onAdd: { hidden: true },
    ariaLabel: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<AvatarGroupProps>;

export const avatarGroupVariants = [
    { name: 'Empty places', element: <AvatarGroup emptySlots={3} showAdd /> },
    { name: 'Empty places · 32', element: <AvatarGroup size={32} emptySlots={3} showAdd /> },
    {
        name: 'Members',
        element: (
            <AvatarGroup
                items={[
                    { id: 'a', letter: 'А', title: 'Анна' },
                    { id: 'd', letter: 'Д', title: 'Денис' },
                ]}
                showAdd
            />
        ),
    },
    {
        name: 'Overflow counter',
        element: (
            <AvatarGroup
                items={[
                    { id: '1', letter: 'А' },
                    { id: '2', letter: 'Б' },
                    { id: '3', letter: 'В' },
                    { id: '4', letter: 'Г' },
                    { id: '5', letter: 'Д' },
                    { id: '6', letter: 'Е' },
                    { id: '7', letter: 'Ж' },
                ]}
            />
        ),
    },
    { name: 'Add disabled', element: <AvatarGroup emptySlots={3} showAdd enabled={false} /> },
] satisfies ComponentVariants;

const PREVIEW_PAIR: AvatarGroupItem[] = [
    { id: 'a', letter: 'А', title: 'Анна' },
    { id: 'd', letter: 'Д', title: 'Денис' },
];
const PREVIEW_CROWD: AvatarGroupItem[] = Array.from({ length: 7 }, (_, index) => ({ id: String(index), letter: 'А' }));

const SurfaceStates = ({ surface }: { surface: 'page' | 'plate' }) => (
    <div
        className={`grid gap-4 rounded-lg p-4 ${surface === 'plate' ? 'bg-surface-base-weak-plate' : 'bg-surface-base-page'}`}
    >
        <p>{surface === 'plate' ? 'На панели · обводка 1px снаружи' : 'На странице · обводка 1px снаружи'}</p>
        <AvatarGroup emptySlots={3} showAdd surface={surface} />
        <AvatarGroup size={32} emptySlots={3} showAdd surface={surface} />
        <AvatarGroup items={PREVIEW_PAIR} showAdd surface={surface} />
        <AvatarGroup emptySlots={3} showAdd enabled={false} surface={surface} />
    </div>
);

const SizeStates = ({ size }: { size: AvatarGroupSize }) => (
    <div className="grid gap-4">
        <p>{size}px · свободные места / участники / переполнение / недоступно</p>
        <AvatarGroup size={size} emptySlots={3} showAdd />
        <AvatarGroup size={size} items={PREVIEW_PAIR} showAdd />
        <AvatarGroup size={size} items={PREVIEW_CROWD} />
        <AvatarGroup size={size} emptySlots={3} showAdd enabled={false} />
    </div>
);

const Preview = () => {
    const [members, setMembers] = useState<AvatarGroupItem[]>([]);
    return (
        <div className="grid gap-6 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <SurfaceStates surface="page" />
            <SurfaceStates surface="plate" />
            <SizeStates size={24} />
            <SizeStates size={32} />
            <AvatarGroup
                items={members}
                emptySlots={Math.max(0, 3 - members.length)}
                showAdd
                enabled={members.length < 4}
                onAdd={() => setMembers((list) => [...list, { id: String(list.length), letter: 'А', title: 'Новый участник' }])}
            />
        </div>
    );
};

export { AvatarGroup };
export { Preview as AvatarGroupPreview };
