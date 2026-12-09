import { IconAsset } from './internal/icon-asset';
import type { Color, ComponentVariants, PropMeta, Text } from './types';

type ListName = "agreement" | "invoice" | "invoice_lira";
type ListIconSize = 16 | 20 | 32 | 40 | 56;

type ListIconProps = {
    name: ListName;
    size?: ListIconSize;
    className?: Text;
    color?: Color;
};

/**
 * Part, not a section. A document glyph for an agreement or an invoice; not a general interface icon.
 * Sits in a list of legal documents. Do not confuse it with DefaultIcon.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Agreement · 16 — <ListIcon name="agreement" />.
 * - Invoice lira · 32 — <ListIcon name="invoice_lira" size={32} />.
 * - Tinted · tertiary — <ListIcon name="invoice" size={32} color="currentColor" className="text-icon-base-tertiary" />.
 * @labels ivi, icon
 */
const ListIcon = ({ name, size = 16, className, color }: ListIconProps) => {
    const src = `/asset-manager/ivi/ios/files/images/icons/list_${name}_${size}.svg`;
    return <IconAsset src={src} label={name} size={size} color={color} className={className} />;
};

export const listIconMeta = {
    name: { label: 'Icon' },
    size: { hidden: true },
    color: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<ListIconProps>;

export const listIconVariants = [
    { name: 'Agreement · 16', element: <ListIcon name="agreement" /> },
    { name: 'Invoice · 16', element: <ListIcon name="invoice" /> },
    { name: 'Invoice lira · 32', element: <ListIcon name="invoice_lira" size={32} /> },
    { name: 'Tinted · tertiary', element: <ListIcon name="invoice" size={32} color="currentColor" className="text-icon-base-tertiary" /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: ListName[] = ['agreement', 'invoice', 'invoice_lira'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Documents · 16px (default)</span>
            <div className="grid grid-cols-4 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <ListIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Sizes · invoice</span>
            <div className="flex flex-wrap items-center gap-3">
                <ListIcon name="invoice" size={16} />
                <ListIcon name="invoice" size={20} />
                <ListIcon name="invoice" size={32} />
                <ListIcon name="invoice" size={40} />
                <ListIcon name="invoice" size={56} />
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Tinted · currentColor (icon-base-tertiary)</span>
            <div className="flex flex-wrap items-center gap-3">
                <ListIcon name="agreement" size={32} color="currentColor" className="text-icon-base-tertiary" />
            </div>
        </div>
    </div>
);

export { ListIcon };
export { Preview as ListIconPreview };
