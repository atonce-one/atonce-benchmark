import {
    Children,
    cloneElement,
    isValidElement,
    useRef,
    useState,
    type ComponentProps,
    type KeyboardEvent,
    type ReactElement,
    type ReactNode,
} from 'react';
import { AvatarPillar } from './AvatarPillar';
import { BlockHeader } from './BlockHeader';
import { Section } from './Section';
import { TextBadge } from './TextBadge';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type SidePadding = 'Default' | 'None' | 'Escape';

type AppIconPickerItem = {
    id: Text;
    label: Text;
    imageSrc: ImagePath;
    disabled?: boolean;
};

type AppIconPickerProps = {
    items?: AppIconPickerItem[];
    children?: ReactNode;
    header?: Text;
    count?: number;
    value?: Text;
    defaultValue?: Text;
    onChange?: (id: string) => void;
    disabled?: boolean;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: SidePadding;
    className?: Text;
};

type PillarElement = ReactElement<ComponentProps<typeof AvatarPillar>>;

// The heading sizes its children: the BlockHeader (first) shrinks to its text instead of filling the row,
// the counter badge (last) becomes a muted chip.
const HEADING_TEXT_CLASS = '*:first:w-auto *:first:min-w-0 *:first:flex-initial';
const COUNT_CHIP_CLASS = '*:last:flex-none *:last:bg-surface-base-elevated *:last:font-bold *:last:text-text-base-tertiary';

/**
 * Section. A headed row of app-icon choices; not one avatar tile and not the account switcher.
 * A heading plus a row of AvatarPillar tiles. Do not use a bare avatar, and do not use it for the account switch in ProfileHeader.
 * Copy one of these:
 * - With counter — <AppIconPicker count={8} items={[ {id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png'}, {id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png'}, {id: 'officer', label: 'Разрешите обратиться', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-green.png'}, {id: 'lada', label: 'Лада Голд', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-gold.png'}, {id: 'mono', label: 'Монохром', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-mono.png.png'}, ]} />.
 * - Another icon selected — <AppIconPicker header="Выбрана другая иконка" defaultValue="dark" items={[ {id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png'}, {id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png'}, {id: 'officer', label: 'Разрешите обратиться', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-green.png'}, ]} />.
 * - One option unavailable — <AppIconPicker header="Недоступный вариант" items={[ {id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png'}, {id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png'}, {id: 'officer', label: 'Разрешите обратиться', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-green.png', disabled: true,}, ]} />.
 * - Disabled — <AppIconPicker header="Недоступен весь выбор" disabled items={[ {id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png'}, {id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png'}, ]} />.
 * - Empty — <AppIconPicker count={0} />.
 * @labels ivi, section
 */
const AppIconPicker = ({
    items = [],
    children,
    header = 'Иконка приложения',
    count,
    value,
    defaultValue,
    onChange,
    disabled = false,
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = 'Default',
    className = '',
}: AppIconPickerProps) => {
    const rootRef = useRef<HTMLDivElement | null>(null);
    const supplied = Children.toArray(children).filter(
        (child): child is PillarElement => isValidElement<ComponentProps<typeof AvatarPillar>>(child) && child.type === AvatarPillar,
    );
    const options: (AppIconPickerItem & { element?: PillarElement })[] =
        children === undefined
            ? items
            : supplied.map((element, index) => ({
                  id: element.props.value ?? String(index),
                  label: element.props.title,
                  imageSrc: element.props.imageSrc ?? '',
                  disabled: element.props.enabled === false,
                  element,
              }));
    const [localValue, setLocalValue] = useState(defaultValue ?? options.find((item) => !item.disabled)?.id);
    const selected = value ?? localValue;
    const enabled = options.filter((item) => !item.disabled);
    const tabStop = enabled.find((item) => item.id === selected)?.id ?? enabled[0]?.id;

    const select = (item: AppIconPickerItem) => {
        if (disabled || item.disabled) return;
        if (value === undefined) setLocalValue(item.id);
        onChange?.(item.id);
    };

    const handleKey = (event: KeyboardEvent<HTMLButtonElement>, item: AppIconPickerItem) => {
        if (disabled || !enabled.length) return;
        const index = enabled.findIndex((option) => option.id === item.id);
        let target = index;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') target = (index + 1) % enabled.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') target = (index - 1 + enabled.length) % enabled.length;
        else if (event.key === 'Home') target = 0;
        else if (event.key === 'End') target = enabled.length - 1;
        else return;
        event.preventDefault();
        const next = enabled[target];
        if (!next) return;
        select(next);
        const button = Array.from(rootRef.current?.querySelectorAll<HTMLButtonElement>('[data-value]') ?? []).find(
            (node) => node.dataset.value === next.id,
        );
        button?.focus({ preventScroll: true });
        button?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    };

    return (
        <Section spacingTop={spacingTop} spacingBottom={spacingBottom} sidePadding={sidePadding} gap="None">
            <div ref={rootRef} className={`min-w-0 font-sans text-text-base-primary ${className}`}>
                {header && (
                    <div className={`mb-4 flex items-center gap-3 ${HEADING_TEXT_CLASS} ${count !== undefined ? COUNT_CHIP_CLASS : ''}`}>
                        <BlockHeader header={header} size="section" />
                        {count !== undefined && (
                            <TextBadge variant="sofia" size="medium">
                                {count}
                            </TextBadge>
                        )}
                    </div>
                )}
                {options.length ? (
                    <div
                        className="-my-1 flex scrollbar-none gap-0.5 overflow-x-auto overscroll-x-contain py-1"
                        role="radiogroup"
                        aria-label={header || 'Иконка приложения'}
                        aria-disabled={disabled || undefined}
                    >
                        {options.map((item) =>
                            cloneElement(item.element ?? <AvatarPillar title={item.label} imageSrc={item.imageSrc} size={56} />, {
                                key: item.id,
                                value: item.id,
                                selectionMode: 'single',
                                selected: selected === item.id,
                                enabled: !disabled && !item.disabled,
                                tabIndex: !disabled && item.id === tabStop ? 0 : -1,
                                onClick: () => {
                                    select(item);
                                    item.element?.props.onClick?.();
                                },
                                onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => {
                                    item.element?.props.onKeyDown?.(event);
                                    if (!event.defaultPrevented) handleKey(event, item);
                                },
                            }),
                        )}
                    </div>
                ) : (
                    <p className="m-0 text-caption text-text-base-tertiary" role="status">
                        Иконки пока не добавлены
                    </p>
                )}
            </div>
        </Section>
    );
};

export const appIconPickerMeta = {
    items: { label: 'Icons' },
    header: { hideable: true },
    count: { hideable: true },
    children: { hidden: true },
    onChange: { hidden: true },
    className: { hidden: true },
    value: { hidden: true },
} satisfies PropMeta<AppIconPickerProps>;

export const appIconPickerVariants = [
    {
        name: 'With counter',
        element: (
            <AppIconPicker
                count={8}
                items={[
                    { id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png' },
                    { id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png' },
                    { id: 'officer', label: 'Разрешите обратиться', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-green.png' },
                    { id: 'lada', label: 'Лада Голд', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-gold.png' },
                    { id: 'mono', label: 'Монохром', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-mono.png.png' },
                ]}
            />
        ),
    },
    {
        name: 'Another icon selected',
        element: (
            <AppIconPicker
                header="Выбрана другая иконка"
                defaultValue="dark"
                items={[
                    { id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png' },
                    { id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png' },
                    { id: 'officer', label: 'Разрешите обратиться', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-green.png' },
                ]}
            />
        ),
    },
    {
        name: 'One option unavailable',
        element: (
            <AppIconPicker
                header="Недоступный вариант"
                items={[
                    { id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png' },
                    { id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png' },
                    {
                        id: 'officer',
                        label: 'Разрешите обратиться',
                        imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-green.png',
                        disabled: true,
                    },
                ]}
            />
        ),
    },
    {
        name: 'Disabled',
        element: (
            <AppIconPicker
                header="Недоступен весь выбор"
                disabled
                items={[
                    { id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png' },
                    { id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png' },
                ]}
            />
        ),
    },
    { name: 'Empty', element: <AppIconPicker header="Пустой список" count={0} /> },
] satisfies ComponentVariants;

const PREVIEW_ITEMS: AppIconPickerItem[] = [
    { id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png' },
    { id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png' },
    { id: 'officer', label: 'Разрешите обратиться', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-green.png' },
    { id: 'lada', label: 'Лада Голд', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-gold.png' },
    { id: 'mono', label: 'Монохром', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-mono.png.png' },
];

const Preview = () => (
    <div className="box-border flex w-full max-w-full flex-col gap-6 bg-surface-base-page py-6">
        <BlockHeader header="AppIconPicker · состояния и варианты" size="section" />
        <AppIconPicker items={PREVIEW_ITEMS} count={8} />
        <AppIconPicker header="Композиция из AvatarPillar" defaultValue="primary">
            <AvatarPillar value="primary" title="Основная" imageSrc={PREVIEW_ITEMS[0]?.imageSrc} />
            <AvatarPillar value="dark" title="Потемнее" imageSrc={PREVIEW_ITEMS[1]?.imageSrc} />
            <AvatarPillar value="unavailable" title="Недоступна" imageSrc={PREVIEW_ITEMS[2]?.imageSrc} enabled={false} />
        </AppIconPicker>
        <AppIconPicker items={PREVIEW_ITEMS} header="Выбрана другая иконка" defaultValue="dark" />
        <AppIconPicker items={PREVIEW_ITEMS.map((item) => ({ ...item, disabled: item.id === 'officer' }))} header="Недоступный вариант" />
        <AppIconPicker items={PREVIEW_ITEMS} header="Недоступен весь выбор" disabled />
        <AppIconPicker items={PREVIEW_ITEMS} header="" sidePadding="None" spacingBottom={0} />
        <AppIconPicker items={[]} header="Пустой список" count={0} />
    </div>
);

export { AppIconPicker };
export { Preview as AppIconPickerPreview };
