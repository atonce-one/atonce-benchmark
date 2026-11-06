import { Artwork } from '@ds/components/Artwork';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Sticky } from '@ds/components/Sticky';

function OnboardingTrialScreen() {
    const finishOnboarding = () => {
        if (typeof window !== 'undefined') {
            window.location.assign('/');
        }
    };

    return (
        <>
            <Sticky side="top" disableBodyPadding>
                <Navbar showStatusBar surface="transparent" showNavigation={false} />
            </Sticky>

            <Artwork
                imageSrc="/api/v0/assets/by-global-id/gid_asset_a6884b0f721b43b19404bb6dc50aa86f/content"
                alt="Пробный месяц подписки Иви"
                spacingTop={0}
                spacingBottom={2}
            />

            <Section gap="Tight" spacingBottom={2}>
                <BlockHeader header="30 дней Иви бесплатно" size="page" arrowMode="none" />
                <div className="flex items-center gap-3">
                    <span className="shrink-0 text-text-base-primary" aria-hidden="true">
                        <DefaultIcon name="certificate" size={20} />
                    </span>
                    <BlockHeader header="Без рекламы в любимых фильмах" size="elsys" arrowMode="none" />
                </div>
                <div className="flex items-center gap-3">
                    <span className="shrink-0 text-text-base-primary" aria-hidden="true">
                        <DefaultIcon name="clock" size={20} />
                    </span>
                    <BlockHeader header="Отменить можно в любой момент" size="elsys" arrowMode="none" />
                </div>
                <SlidePoints count={3} activeIndex={2} />
            </Section>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={4} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Попробовать бесплатно"
                        href="/"
                        onClick={finishOnboarding}
                    />
                    <Button
                        style="player"
                        size={48}
                        fullWidth
                        label="Не сейчас"
                        href="/"
                        onClick={finishOnboarding}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { OnboardingTrialScreen };
