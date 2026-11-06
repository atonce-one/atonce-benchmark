import { Artwork } from '@ds/components/Artwork';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

function PromoSuccess() {
    const handleStartWatching = () => {
        window.location.hash = 'home';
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
                />
            </Sticky>

            <Artwork
                imageSrc="/api/v0/assets/by-global-id/gid_asset_cc41f730180f439e93b4537303097449/content"
                alt="Промокод активирован"
                frame="bleed"
                spacingTop={4}
                spacingBottom={2}
            />

            <Section gap="Tight" spacingBottom={6}>
                <BlockHeader header="Промокод активирован" size="page" arrowMode="none" />
                <BlockHeader
                    header="Вам начислено 30 дней подписки Иви. Действует до 25 июля 2025"
                    size="elsys"
                    arrowMode="none"
                />
            </Section>

            <Sticky side="bottom">
                <Section spacingTop={2} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Смотреть"
                        onClick={handleStartWatching}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export default PromoSuccess;
export { PromoSuccess };
