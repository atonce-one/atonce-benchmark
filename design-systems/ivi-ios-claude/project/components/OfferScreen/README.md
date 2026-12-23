A screen of the product, composed from this system's components: `offer.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { Artwork } from './components/Artwork';
import { BlockHeader } from './components/BlockHeader';
import { Button } from './components/Button';
import { DefaultIcon } from './components/DefaultIcon';
import { Navbar } from './components/Navbar';
import { Section } from './components/Section';
import { Sticky } from './components/Sticky';

/**
 * ## Page: Offer
 *
 * One seasonal price. The picture, two facts, and two buttons pinned to the bottom.
 * Figma CvICJ6QjAEFyHmhbLlVdzo, node 1:7445.
 */
export function OfferScreen() {
    return (
        <>
            <Sticky side="top" disableBodyPadding>
                <Navbar showStatusBar surface="transparent" showNavigation={false} />
            </Sticky>

            <Artwork
                imageSrc="/asset-manager/ivi/ios/files/images/screens/offer_price.png"
                alt="2390 ₽ вместо 4780 ₽"
                spacingTop={2}
                spacingBottom={2}
            />

            <Section gap="Tight" spacingBottom={2}>
                <BlockHeader
                    header="Проведи новый год с Иви + Amediateka"
                    size="page"
                    arrowMode="none"
                />
                <div className="flex items-center gap-3">
                    <span className="shrink-0 text-text-base-primary" aria-hidden="true">
                        <DefaultIcon name="certificate" size={20} />
                    </span>
                    <BlockHeader header="365 дней отличного кино со скидкой 62%" size="elsys" arrowMode="none" />
                </div>
                <div className="flex items-center gap-3">
                    <span className="shrink-0 text-text-base-primary" aria-hidden="true">
                        <DefaultIcon name="clock" size={20} />
                    </span>
                    <BlockHeader header="Продление будет по той же цене" size="elsys" arrowMode="none" />
                </div>
                <BlockHeader header="Подробные условия акции" size="group" arrowMode="none" />
            </Section>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={4} spacingBottom={4}>
                    <Button style="primary" size={48} fullWidth label="Подключить со скидкой" />
                    <Button style="player" size={48} fullWidth label="Отключить подписку" />
                </Section>
            </Sticky>
        </>
    );
}
```
