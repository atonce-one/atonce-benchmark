import { Navbar } from './components/Navbar';
import { PurchaseGroup } from './components/PurchaseGroup';
import { Sticky } from './components/Sticky';

/**
 * ## Page: Purchase
 *
 * Buy or rent, two qualities each. The artboard header said «Настройки»; the content is this choice.
 * Figma CvICJ6QjAEFyHmhbLlVdzo, node 1:13022.
 */
export function PurchaseScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="transparent" showBackButton />
            </Sticky>

            <PurchaseGroup />
            <PurchaseGroup
                icon="rent"
                title="Аренда"
                subtitle="30 дней для начала просмотра, и 48 часов, чтобы его завершить"
                options={[
                    { title: 'Full HD', caption: '5.1', price: '249 ₽' },
                    { title: 'SD', price: '149 ₽' },
                ]}
            />
        </>
    );
}
