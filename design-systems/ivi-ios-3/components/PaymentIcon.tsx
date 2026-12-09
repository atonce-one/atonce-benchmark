import { IconAsset } from './internal/icon-asset';
import type { Color, ComponentVariants, PropMeta, Text } from './types';

type PaymentName = "card" | "card_add" | "discount" | "free_traffic" | "gift" | "history" | "history_fill" | "money_questions" | "payment" | "qr_code" | "rent" | "sale" | "security" | "show_all";
type PaymentIconSize = 12 | 16 | 20 | 32 | 40 | 56 | 64 | 72;

type PaymentIconProps = {
    color?: Color;
    name: PaymentName;
    size?: PaymentIconSize;
    className?: Text;
};

const paymentSizeMap: Record<PaymentName, PaymentIconSize[]> = { card: [16, 20, 32, 40, 56], card_add: [16, 20, 32, 40, 56, 72], discount: [16, 20, 32, 40, 56], free_traffic: [16, 20, 32, 40, 56], gift: [16, 20, 32, 40, 56, 72], history: [12, 16, 20, 32, 40, 56, 72], history_fill: [12], money_questions: [16, 20, 32, 40, 56], payment: [16, 20, 32, 40, 56], qr_code: [16, 20, 32, 40, 56], rent: [16, 20, 32, 40, 56, 72], sale: [16, 20, 32, 40, 56], security: [16, 20, 32, 40, 56], show_all: [16, 20, 32, 40, 56, 64, 72] };

/**
 * Part, not a section. A payment glyph (card, gift, discount, purchase history); not a subscription-benefit icon and not a quality mark.
 * Sits in payment methods and purchase history. Do not confuse it with AdvantageIcon or with an HD or 4K mark.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Card · 20 — <PaymentIcon name="card" size={20} />.
 * - Default size · 16 — <PaymentIcon name="history" />.
 * - Tinted · tertiary — <PaymentIcon name="qr_code" size={32} color="currentColor" className="text-icon-base-tertiary" />.
 * @labels ivi, icon
 */
const PaymentIcon = ({ name, size = 16, className, color }: PaymentIconProps) => {
    const availableSizes = paymentSizeMap[name];
    let actualSize: PaymentIconSize = size;
    if (!availableSizes.includes(size)) actualSize = availableSizes[0] ?? size;
    const src = `/asset-manager/ivi/ios/files/images/icons/payment_${name}_${actualSize}.svg`;
    return <IconAsset src={src} label={name} size={actualSize} color={color} className={className} />;
};

export const paymentIconMeta = {
    name: { label: 'Icon' },
    size: { hidden: true },
    color: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<PaymentIconProps>;

export const paymentIconVariants = [
    { name: 'Card · 20', element: <PaymentIcon name="card" size={20} /> },
    { name: 'Gift · 20', element: <PaymentIcon name="gift" size={20} /> },
    { name: 'Default size · 16', element: <PaymentIcon name="history" /> },
    { name: 'Tinted · tertiary', element: <PaymentIcon name="qr_code" size={32} color="currentColor" className="text-icon-base-tertiary" /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: PaymentName[] = ['card', 'card_add', 'discount', 'free_traffic', 'gift', 'history', 'money_questions', 'payment', 'qr_code', 'rent', 'sale', 'security'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Names · 16px (default)</span>
            <div className="grid grid-cols-4 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <PaymentIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Tinted · currentColor (icon-base-tertiary)</span>
            <div className="flex flex-wrap items-center gap-3">
                <PaymentIcon name="qr_code" size={32} color="currentColor" className="text-icon-base-tertiary" />
                <PaymentIcon name="card_add" size={32} color="currentColor" className="text-icon-base-tertiary" />
                <PaymentIcon name="discount" size={32} color="currentColor" className="text-icon-base-tertiary" />
            </div>
        </div>
    </div>
);

export { PaymentIcon };
export { Preview as PaymentIconPreview };
