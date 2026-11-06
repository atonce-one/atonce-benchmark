import type { ComponentProps } from 'react';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Section } from '@ds/components/Section';
import type { ComponentVariants, PropMeta, Text } from '@ds/components/types';

type EmptyStateProps = {
    icon?: ComponentProps<typeof DefaultIcon>['name'];
    caption: Text;
};

/**
 * Section. A centred icon and one sentence for a screen that has nothing to list; not a poster shelf and not an error field.
 * Notifications uses it between the title and the tab bar. Do not fill the empty area with extra rows.
 * Copy one of these:
 * - Bell — <EmptyState caption="Здесь появляются только важные сообщения" />.
 * @labels ivi, section
 */
const EmptyState = ({ icon = 'pull', caption }: EmptyStateProps) => (
    <Section spacingTop={0} spacingBottom={0}>
        <div className="pointer-events-none fixed inset-0 z-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="text-text-base-secondary" aria-hidden="true">
                <DefaultIcon name={icon} size={32} />
            </span>
            <p className="m-0 max-w-full font-sans text-caption text-text-base-secondary">{caption}</p>
        </div>
    </Section>
);

export const emptyStateMeta = {
    icon: { label: 'Icon' },
    caption: { label: 'Sentence' },
} satisfies PropMeta<EmptyStateProps>;

export const emptyStateVariants = [
    { name: 'Bell', element: <EmptyState caption="Здесь появляются только важные сообщения" /> },
    { name: 'Search', element: <EmptyState icon="search" caption="Ничего не нашлось" /> },
] satisfies ComponentVariants;

export { EmptyState };
export default EmptyState;
