import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Cancel · losses
 *
 * Шаг 2 из 7 сценария удержания: что пользователь потеряет без подписки.
 */
function CancelLossesScreen() {
    const goTo = (pageId: string) => {
        if (typeof window !== 'undefined') {
            window.location.href = `./${pageId}`;
        }
    };

    const handleBack = () => goTo('cancel_reason');
    const handleStay = () => {
        // Заглушка: остаться с подпиской
    };
    const handleCancelAnyway = () => goTo('cancel_confirm');

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton surface="transparent" onBackClick={handleBack} />
            </Sticky>

            <Section spacingTop={2} spacingBottom={4}>
                <BlockHeader
                    header="Вот что останется без подписки"
                    subheader="Вы посмотрели 47 фильмов и 6 сериалов"
                    size="page"
                    composition="chep"
                    arrowMode="none"
                />
            </Section>

            <CellGroup spacingBottom={6}>
                <Cell
                    title="12 000+ фильмов и сериалов"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="movies" size={20} />}
                    actionType="empty"
                />
                <Cell
                    title="4K и HDR"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="quality" size={20} />}
                    actionType="empty"
                />
                <Cell
                    title="Просмотр без рекламы"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="no_ads" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <PosterShelf
                header="Буду смотреть · 18"
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_192a4ad4ad004ab28cf06d9f0fed6580/content', alt: 'Ронин' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_e5aad56a4e53456abc61f6de758a6112/content', alt: 'Во все тяжкие' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_7f2b3f919a80408d8718a098da14edec/content', alt: 'Курьер' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_247bbac09800461ca17342ca6e2bdcf5/content', alt: 'Американская история Икс' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content', alt: 'Постер из списка «Буду смотреть»' },
                ]}
            />

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={4} spacingBottom={4}>
                    <Button style="primary" size={48} fullWidth label="Остаться с Иви" onClick={handleStay} />
                    <Button style="player" size={48} fullWidth label="Всё равно отменить" onClick={handleCancelAnyway} />
                </Section>
            </Sticky>
        </>
    );
}

export default CancelLossesScreen;
export { CancelLossesScreen };
