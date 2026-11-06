import { Artwork } from '@ds/components/Artwork';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Sticky } from '@ds/components/Sticky';

type OnboardingWelcomeProps = {
    onStart?: () => void;
    onSignIn?: () => void;
};

/**
 * ## Page: Onboarding welcome
 *
 * Шаг 1 из 3 онбординга нового зрителя ivi. «Начать» передаёт управление хосту
 * (переход на onboarding_genres), «У меня уже есть аккаунт» — колбэк входа для хоста.
 */
function OnboardingWelcomeScreen({ onStart, onSignIn }: OnboardingWelcomeProps) {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="transparent" showBackButton={false} />
            </Sticky>

            <Artwork
                imageSrc="/api/v0/assets/by-global-id/gid_asset_e6625e9b731d46ef8777611e32ae2c3a/content"
                alt="Герой в развевающемся плаще стоит на скале посреди пустыни, вдали поднимается огненный взрыв"
                frame="bleed"
                spacingTop={4}
                spacingBottom={2}
            />

            <Section gap="Medium" spacingBottom={6}>
                <BlockHeader
                    header="Добро пожаловать в Иви"
                    subheader="Фильмы, сериалы и мультфильмы для всей семьи"
                    size="page"
                    composition="chep"
                    arrowMode="none"
                />
                <SlidePoints count={3} activeIndex={0} label="Шаг 1 из 3" />
            </Section>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={2} spacingBottom={4}>
                    <Button style="primary" size={48} fullWidth label="Начать" onClick={onStart} />
                    <Button
                        style="player"
                        size={48}
                        fullWidth
                        label="У меня уже есть аккаунт"
                        onClick={onSignIn}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { OnboardingWelcomeScreen };
