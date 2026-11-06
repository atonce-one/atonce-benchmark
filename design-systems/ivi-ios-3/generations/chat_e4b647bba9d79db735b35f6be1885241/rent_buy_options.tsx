import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { SubscriptionPack } from '@ds/components/SubscriptionPack';
import { QualityIcon } from '@ds/components/QualityIcon';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';

type OfferId = 'rentHd' | 'rent4k' | 'buyHd' | 'buy4k';

const PRICE: Record<OfferId, string> = {
    rentHd: '199\u00A0₽',
    rent4k: '299\u00A0₽',
    buyHd: '599\u00A0₽',
    buy4k: '799\u00A0₽',
};

/**
 * ## Page: Rent or Buy — options sheet
 *
 * Decision sheet opened from the title: rent for 48 hours after start or buy forever, in HD or 4K.
 * Exactly one offer is selected; the single primary button shows its price.
 */
function RentBuyOptionsScreen() {
    const [selected, setSelected] = useState<OfferId>('rent4k');
    const status = (id: OfferId): 'selected' | 'unselected' => (id === selected ? 'selected' : 'unselected');

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showNavigation
                    surface="opaque"
                    showBackButton={false}
                    showTitle
                    title="Dune: Part Two"
                    showExtraButton
                    extraButtonIcon="close"
                    onExtraClick={() => window.history.back()}
                />
            </Sticky>
            <Section spacingTop={4} spacingBottom={0} gap="Small">
                <BlockHeader
                    header="Rent"
                    subheader="48 hours to watch after you start. 30 days to start."
                    size="section"
                />
                <div className="flex gap-2">
                    <div className="flex flex-1 flex-col gap-2">
                        <QualityIcon name="hd" size={32} />
                        <SubscriptionPack
                            price={PRICE.rentHd}
                            meta="HD"
                            subtitle="48 hours to watch after you start"
                            style="base"
                            status={status('rentHd')}
                            hasInfoBadge={false}
                            onSelect={() => setSelected('rentHd')}
                        />
                    </div>
                    <div className="flex flex-1 flex-col gap-2">
                        <QualityIcon name="4k" size={32} />
                        <SubscriptionPack
                            price={PRICE.rent4k}
                            meta="4K"
                            subtitle="48 hours to watch after you start"
                            style="base"
                            status={status('rent4k')}
                            hasInfoBadge={false}
                            onSelect={() => setSelected('rent4k')}
                        />
                    </div>
                </div>
            </Section>
            <Section spacingTop={8} spacingBottom={0} gap="Small">
                <BlockHeader
                    header="Buy"
                    subheader="Yours forever, on all your devices"
                    size="section"
                />
                <div className="flex gap-2">
                    <div className="flex flex-1 flex-col gap-2">
                        <QualityIcon name="hd" size={32} />
                        <SubscriptionPack
                            price={PRICE.buyHd}
                            meta="HD"
                            subtitle="Yours forever, on all your devices"
                            style="base"
                            status={status('buyHd')}
                            hasInfoBadge={false}
                            onSelect={() => setSelected('buyHd')}
                        />
                    </div>
                    <div className="flex flex-1 flex-col gap-2">
                        <QualityIcon name="4k" size={32} />
                        <SubscriptionPack
                            price={PRICE.buy4k}
                            meta="4K"
                            subtitle="Yours forever, on all your devices"
                            style="base"
                            status={status('buy4k')}
                            hasInfoBadge={false}
                            onSelect={() => setSelected('buy4k')}
                        />
                    </div>
                </div>
            </Section>
            <Sticky side="bottom">
                <Section background="Primary" spacingTop={3} spacingBottom={8} gap="None">
                    <Button
                        style="primary"
                        size={56}
                        fullWidth
                        label={`Continue · ${PRICE[selected]}`}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { RentBuyOptionsScreen };
