import { Artwork } from '@ds/components/Artwork';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

type TroyPromoProps = {
    onBackClick?: () => void;
    onBuyClick?: () => void;
    onRentClick?: () => void;
};

/**
 * ## Page: Troy promo
 *
 * Продажа фильма «Троя: Война крови»: ключевой арт, заголовок, два факта
 * и две кнопки, закреплённые снизу. Реальной оплаты нет — только колбэки хоста.
 */
function TroyPromoScreen({ onBackClick, onBuyClick, onRentClick }: TroyPromoProps = {}) {
    return (
        <>
            <Sticky side="top" disableBodyPadding>
                <Navbar
                    showStatusBar
                    surface="transparent"
                    showBackButton
                    backButtonText="Назад"
                    onBackClick={onBackClick}
                />
            </Sticky>

            <Artwork
                imageSrc="/api/v0/assets/by-global-id/gid_asset_38891947e0484705a3a8da2d9ef45db6/content"
                alt="Ключевой арт фильма «Троя: Война крови»"
                spacingTop={2}
                spacingBottom={2}
            />

            <Section gap="Tight" spacingBottom={2}>
                <BlockHeader
                    header="Десять лет осады. Одна ночь резни"
                    size="page"
                    arrowMode="none"
                />
                <div className="flex items-center gap-3">
                    <span className="shrink-0 text-text-base-primary" aria-hidden="true">
                        <DefaultIcon name="certificate" size={20} />
                    </span>
                    <BlockHeader header="Премьера 2026 года только на Иви" size="elsys" arrowMode="none" />
                </div>
                <div className="flex items-center gap-3">
                    <span className="shrink-0 text-text-base-primary" aria-hidden="true">
                        <DefaultIcon name="show" size={20} />
                    </span>
                    <BlockHeader header="В 4K и с Dolby Atmos" size="elsys" arrowMode="none" />
                </div>
            </Section>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={4} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label={'Купить за 399\u00A0₽'}
                        onClick={onBuyClick}
                    />
                    <Button
                        style="player"
                        size={48}
                        fullWidth
                        label={'Взять в аренду за 199\u00A0₽'}
                        onClick={onRentClick}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { TroyPromoScreen };
