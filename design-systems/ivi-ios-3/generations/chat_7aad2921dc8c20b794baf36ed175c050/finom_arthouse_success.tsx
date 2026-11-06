import { Artwork } from '@ds/components/Artwork';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

const NB = '\u00A0';

function FinomArthouseSuccessScreen() {
    const openCollection = () => {
        // Заглушка: переход в арт-хаус коллекцию
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="transparent"
                    showBackButton={false}
                    showExtraButton
                    extraButtonIcon="close"
                    onExtraClick={() => window.history.back()}
                />
            </Sticky>

            <Artwork
                imageSrc="/api/v0/assets/by-global-id/gid_asset_8f47e4d76e674c79a80a0e9cc9a08a8f/content"
                alt="Оплата прошла"
                frame="mark"
                spacingTop={4}
                spacingBottom={2}
            />

            <Section gap="Tight" spacingBottom={6}>
                <BlockHeader header="Подписка подключена" size="page" arrowMode="none" />
                <BlockHeader
                    header={`Скидка 50% с${NB}картой Finom. Арт-хаус коллекция уже открыта`}
                    size="elsys"
                    arrowMode="none"
                />
            </Section>

            <CellGroup spacingBottom={8} sidePadding="Default">
                <Cell
                    title={`Finom${NB}··· 2048`}
                    iconSize={20}
                    leftSide={<PaymentIcon name="card" size={20} />}
                    meta={`199${NB}₽`}
                    actionType="empty"
                />
                <Cell
                    title="Следующее списание"
                    iconSize={20}
                    leftSide={<PaymentIcon name="history" size={20} />}
                    meta={`12${NB}июля`}
                    actionType="empty"
                />
            </CellGroup>

            <PosterShelf
                header="Арт-хаус коллекция"
                onSeeAll={openCollection}
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_bf67a249c2244930b454266537f49253/content', alt: 'Паразиты', ageValue: '18+', onClick: openCollection },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content', alt: 'Олдбой', ageValue: '18+', onClick: openCollection },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content', alt: 'Новый кинотеатр «Парадизо»', ageValue: '16+', onClick: openCollection },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_639668b6b402449fa5b8361224abe67f/content', alt: 'Яркий летний день', ageValue: '16+', onClick: openCollection },
                ]}
            />

            <Sticky side="bottom">
                <Section spacingTop={2} spacingBottom={4}>
                    <Button style="primary" size={48} fullWidth label="Смотреть арт-хаус" onClick={openCollection} />
                </Section>
            </Sticky>
        </>
    );
}

export { FinomArthouseSuccessScreen };
