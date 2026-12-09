import { BlockHeader } from '@ds/components/BlockHeader';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Section } from '@ds/components/Section';
import type { ComponentVariants, Multiline, PropMeta, Text } from '@ds/components/types';

type PurchaseOption = {
    title: Text;
    caption?: Text;
    price: Text;
};

type PurchaseGroupProps = {
    title?: Text;
    subtitle?: Multiline;
    icon?: 'purchase' | 'rent';
    options?: PurchaseOption[];
};

const buyOptions: PurchaseOption[] = [
    { title: 'Full HD', caption: '5.1', price: '449 ₽' },
    { title: 'SD', price: '379 ₽' },
];

const rentOptions: PurchaseOption[] = [
    { title: 'Full HD', caption: '5.1', price: '249 ₽' },
    { title: 'SD', price: '149 ₽' },
];

/**
 * Section. A buy or rent heading over two quality-and-price cards; not a subscription tariff and not one poster.
 * Two of these make the purchase screen. Do not replace the pair with SubscriptionPack.
 * Copy one of these:
 * - Buy — <PurchaseGroup />.
 * - Rent — <PurchaseGroup icon="rent" title="Аренда" subtitle="30 дней для начала просмотра, и 48 часов, чтобы его завершить" options={[{ title: 'Full HD', caption: '5.1', price: '249 ₽' }, { title: 'SD', price: '149 ₽' }]} />.
 * @labels ivi, section
 */
const PurchaseGroup = ({
    title = 'Покупка',
    subtitle = 'Навсегда и без ограничений',
    icon = 'purchase',
    options = buyOptions,
}: PurchaseGroupProps) => (
    <Section gap="Small" spacingBottom={6}>
        <div className="flex items-start gap-3">
            <span className="mt-0.5 text-text-base-primary" aria-hidden="true">
                <PaymentIcon name={icon === 'rent' ? 'rent' : 'card'} size={20} />
            </span>
            <BlockHeader header={title} subheader={subtitle} size="section" composition="chep" arrowMode="none" />
        </div>
        <div className="grid grid-cols-2 gap-2">
            {options.map((option) => (
                <div key={option.title + option.price} className="flex flex-col gap-2 rounded-lg bg-surface-base-plate p-4 font-sans">
                    <span className="text-subtitle font-medium text-text-base-primary">{option.title}</span>
                    <span className="text-caption text-text-base-secondary">{option.caption || ' '}</span>
                    <span className="text-title-m font-bold text-text-base-primary">{option.price}</span>
                </div>
            ))}
        </div>
    </Section>
);

export const purchaseGroupMeta = {
    title: { label: 'Heading' },
    subtitle: { label: 'Note' },
    icon: { label: 'Heading icon' },
} satisfies PropMeta<PurchaseGroupProps>;

export const purchaseGroupVariants = [
    { name: 'Buy', element: <PurchaseGroup /> },
    {
        name: 'Rent',
        element: (
            <PurchaseGroup
                icon="rent"
                title="Аренда"
                subtitle="30 дней для начала просмотра, и 48 часов, чтобы его завершить"
                options={rentOptions}
            />
        ),
    },
] satisfies ComponentVariants;

export { PurchaseGroup };
export default PurchaseGroup;
