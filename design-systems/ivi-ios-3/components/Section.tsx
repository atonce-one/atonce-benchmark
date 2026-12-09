import type { ReactNode } from 'react';
import { runtimeVars } from './internal/runtime';
import type { Color, ComponentVariants, PropMeta, Range, Text } from './types';

type SectionSidePadding = "Default" | "None" | "Escape";
type SectionBackground = "Transparent" | "Primary" | "Secondary";
type SectionGap = "None" | "Joined" | "Tight" | "Small" | "Medium" | "Wide";

type SectionProps = {
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: SectionSidePadding;
    background?: SectionBackground;
    backgroundColor?: Color;
    gap?: SectionGap;
    className?: Text;
    ariaLabelledBy?: Text;
    children?: ReactNode;
};

const MAX_SPACING_STEP = 12;

const clampSpacingStep = (value: number | undefined, fallback: number): number => {
    const raw = typeof value === "number" && Number.isFinite(value) ? Math.round(value) : fallback;
    return Math.max(0, Math.min(MAX_SPACING_STEP, raw));
};

// Indexed by spacing step 0–12 (4px grid).
const SPACING_TOP_CLASS = ['pt-0', 'pt-1', 'pt-2', 'pt-3', 'pt-4', 'pt-5', 'pt-6', 'pt-7', 'pt-8', 'pt-9', 'pt-10', 'pt-11', 'pt-12'];
const SPACING_BOTTOM_CLASS = ['pb-0', 'pb-1', 'pb-2', 'pb-3', 'pb-4', 'pb-5', 'pb-6', 'pb-7', 'pb-8', 'pb-9', 'pb-10', 'pb-11', 'pb-12'];

// The body publishes its side padding to nested sections; `Escape` cancels the parent's padding.
const SIDE_PADDING_CLASS: Record<SectionSidePadding, { root: string; body: string }> = {
    Default: { root: '', body: 'section-px-4' },
    None: { root: '', body: 'section-px-0' },
    Escape: { root: 'section-escape', body: 'section-px-0' },
};

const BACKGROUND_CLASS: Record<SectionBackground, string> = {
    Transparent: 'bg-transparent',
    Primary: 'bg-surface-base-page',
    Secondary: 'bg-surface-base-plate',
};

const GAP_CLASS: Record<SectionGap, string> = {
    None: 'gap-0',
    Joined: 'gap-0.5',
    Tight: 'gap-2',
    Small: 'gap-3',
    Medium: 'gap-4',
    Wide: 'gap-5',
};

/**
 * Section. The empty spacing shell: padding, background and gap. A page child when no domain section fits, with parts in its children; not a shelf, not a hero, not a button.
 * It only holds outer spacing, side padding, background and gap. Do not choose it as a shelf or a hero; other components supply the content.
 * Copy one of these:
 * - Joined rows — <Section gap="Joined" background="Primary" />.
 * - Primary background — <Section background="Primary" />.
 * - Secondary · padded — <Section background="Secondary" spacingTop={6} spacingBottom={8} />.
 * - Escape inside primary — <Section background="Primary"><Section background="Secondary" sidePadding="Escape" spacingTop={6} spacingBottom={6}><div className="rounded-md bg-surface-base-plate p-3 text-caption text-text-base-primary">Escape</div></Section></Section>.
 * - Custom colour — <Section backgroundColor="#1f1f1f" spacingTop={4} spacingBottom={4} gap="Tight" />.
 * @labels ivi, section
 */
const Section = ({
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = "Default",
    background = "Transparent",
    backgroundColor,
    gap = "Medium",
    className = '',
    ariaLabelledBy,
    children,
}: SectionProps) => {
    const side = SIDE_PADDING_CLASS[sidePadding] ?? SIDE_PADDING_CLASS.Default;
    const backgroundClass = backgroundColor ? 'bg-runtime-color' : BACKGROUND_CLASS[background] ?? BACKGROUND_CLASS.Transparent;
    return (
        <section
            aria-labelledby={ariaLabelledBy}
            className={['font-sans', backgroundClass, side.root, className].join(' ')}
            style={runtimeVars({ color: backgroundColor })}
        >
            <div
                className={[
                    'flex flex-col',
                    GAP_CLASS[gap] ?? GAP_CLASS.Medium,
                    SPACING_TOP_CLASS[clampSpacingStep(spacingTop, 0)],
                    SPACING_BOTTOM_CLASS[clampSpacingStep(spacingBottom, 6)],
                    side.body,
                ].join(' ')}
            >
                {children}
            </div>
        </section>
    );
};

export const sectionMeta = {
    spacingTop: { label: 'Spacing top' },
    spacingBottom: { label: 'Spacing bottom' },
    sidePadding: { label: 'Side padding' },
    backgroundColor: { hideable: true, label: 'Custom colour' },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
    children: { hidden: true },
} satisfies PropMeta<SectionProps>;

export const sectionVariants = [
    {
        name: 'Joined rows',
        element: (
            <Section gap="Joined" background="Primary">
                <div className="rounded-md bg-surface-base-plate p-3 text-caption text-text-base-primary">Joined</div>
                <div className="rounded-md bg-surface-base-plate p-3 text-caption text-text-base-primary">Second row</div>
            </Section>
        ),
    },
    {
        name: 'Primary background',
        element: (
            <Section background="Primary">
                <div className="font-bold text-text-base-primary">Default section</div>
            </Section>
        ),
    },
    {
        name: 'Secondary · padded',
        element: (
            <Section background="Secondary" spacingTop={6} spacingBottom={8}>
                <div className="rounded-md bg-surface-base-plate p-3 text-caption text-text-base-primary">Padded section</div>
            </Section>
        ),
    },
    {
        name: 'Escape inside primary',
        element: (
            <Section background="Primary">
                <Section background="Secondary" sidePadding="Escape" spacingTop={6} spacingBottom={6}>
                    <div className="rounded-md bg-surface-base-plate p-3 text-caption text-text-base-primary">Escape</div>
                </Section>
            </Section>
        ),
    },
    {
        name: 'Custom colour',
        element: (
            <Section backgroundColor="#1f1f1f" spacingTop={4} spacingBottom={4} gap="Tight">
                <div className="text-body font-medium text-text-base-primary">Своя подложка</div>
                <div className="text-caption text-text-base-secondary">backgroundColor перекрывает background</div>
            </Section>
        ),
    },
] satisfies ComponentVariants;

const PreviewPlaceholder = ({ children }: { children: ReactNode }) => (
    <div className="rounded-md bg-surface-base-plate p-3 text-caption text-text-base-primary">{children}</div>
);

const Preview = () => (
    <div className="flex flex-col gap-6 bg-surface-base-page py-6">
        <Section gap="Joined" background="Primary">
            <PreviewPlaceholder>Joined</PreviewPlaceholder>
            <PreviewPlaceholder>Second row</PreviewPlaceholder>
        </Section>
        <Section background="Primary">
            <div className="font-bold text-text-base-primary">Default section</div>
        </Section>
        <Section background="Secondary" spacingTop={6} spacingBottom={8}>
            <PreviewPlaceholder>Padded section</PreviewPlaceholder>
        </Section>
        <Section background="Primary">
            <Section background="Secondary" sidePadding="Escape" spacingTop={6} spacingBottom={6}>
                <PreviewPlaceholder>Escape</PreviewPlaceholder>
            </Section>
        </Section>
        <Section backgroundColor="#1f1f1f" spacingTop={4} spacingBottom={4} gap="Tight">
            <PreviewPlaceholder>Custom colour</PreviewPlaceholder>
        </Section>
    </div>
);

export { Section };
export { Preview as SectionPreview };
