import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowIcon } from './ArrowIcon';
import type { ComponentVariants, Multiline, PropMeta, Text } from './types';

type AccordionProps = {
    title: Text;
    children?: ReactNode;
    description?: Multiline;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    state?: 'idle' | 'pressed';
    className?: Text;
};

/**
 * Section. One full-width question that opens its answer; not a filter row and not a settings cell.
 * A heading, a chevron and a collapsible answer, stacked on a help or terms page. Do not use it for a settings row (Cell) or for the filter stack (DropdownFilters).
 * Copy one of these:
 * - Closed — <Accordion title="Как отменить подписку?" description="Откройте профиль и перейдите в управление подписками." />.
 * - Opened — <Accordion title="Можно смотреть без интернета?" description="Да — скачайте фильм или серию заранее в разделе «Загрузки». Контент хранится на устройстве 30 дней, после чего его нужно обновить при подключении к сети." defaultOpen />.
 * @labels ivi, section
 */
const Accordion = ({ title, children, description, open, defaultOpen = false, onOpenChange, state = 'idle', className = '' }: AccordionProps) => {
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const expanded = open ?? internalOpen;
    const panelId = useId();
    const toggle = () => {
        if (open === undefined) setInternalOpen(!expanded);
        onOpenChange?.(!expanded);
    };
    return (
        <div
            className={[
                'box-border w-full overflow-hidden rounded-lg font-sans text-text-base-primary',
                state === 'pressed' ? 'bg-surface-base-selected' : 'bg-surface-base-plate has-active:bg-surface-base-selected',
                className,
            ].join(' ')}
        >
            <button
                type="button"
                className={[
                    'm-0 box-border flex w-full cursor-pointer items-start gap-4 border-0 bg-transparent px-5 pt-4 text-left text-inherit tap-highlight-transparent',
                    'focus-visible:rounded-lg focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-text-base-primary',
                    expanded ? 'pb-2' : 'pb-4',
                ].join(' ')}
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={toggle}
            >
                <span className="min-w-0 flex-1 text-body font-medium wrap-anywhere">{title}</span>
                <span className="flex h-5 w-4 flex-none items-center justify-center text-text-base-primary" aria-hidden="true">
                    <ArrowIcon name={expanded ? 'up' : 'down'} size={16} />
                </span>
            </button>
            <div id={panelId} hidden={!expanded} className="px-5 pb-5 text-caption font-regular text-text-base-secondary wrap-anywhere">
                {children ?? description}
            </div>
        </div>
    );
};

export const accordionMeta = {
    children: { hidden: true },
    onOpenChange: { hidden: true },
    className: { hidden: true },
    description: { hideable: true },
} satisfies PropMeta<AccordionProps>;

export const accordionVariants = [
    { name: 'Closed', element: <Accordion title="Как отменить подписку?" description="Откройте профиль и перейдите в управление подписками." /> },
    {
        name: 'Opened',
        element: (
            <Accordion
                title="Можно смотреть без интернета?"
                description="Да — скачайте фильм или серию заранее в разделе «Загрузки». Контент хранится на устройстве 30 дней, после чего его нужно обновить при подключении к сети."
                defaultOpen
            />
        ),
    },
    { name: 'Pressed', element: <Accordion title="Как отменить подписку?" description="Откройте профиль и перейдите в управление подписками." state="pressed" /> },
] satisfies ComponentVariants;

const PREVIEW_DESCRIPTION =
    'Да — скачайте фильм или серию заранее в разделе «Загрузки». Контент хранится на устройстве 30 дней, после чего его нужно обновить при подключении к сети.';

const Preview = () => (
    <div className="box-border grid w-full gap-8 bg-surface-base-page p-6 font-sans text-text-base-primary">
        <h3 className="m-0 text-body-l font-medium text-text-base-secondary">Accordion · App · все 4 варианта</h3>
        <div className="grid items-start gap-6 tablet:grid-cols-2">
            {(['idle', 'pressed'] as const).flatMap((state) =>
                [false, true].map((isOpen) => (
                    <section key={state + isOpen} className="grid min-w-0 content-start gap-3">
                        <p className="m-0 text-caption font-regular text-text-base-tertiary wrap-anywhere">
                            {isOpen ? 'opened' : 'closed'} · {state}
                        </p>
                        <Accordion title="Можно смотреть без интернета?" description={PREVIEW_DESCRIPTION} open={isOpen} state={state} />
                    </section>
                )),
            )}
        </div>
        <section className="grid min-w-0 content-start gap-3">
            <h3 className="m-0 text-body-l font-medium text-text-base-secondary">Интерактивный пример</h3>
            <Accordion title="Как отменить подписку?" description="Откройте профиль и перейдите в управление подписками." />
        </section>
    </div>
);

export { Accordion };
export { Preview as AccordionPreview };
