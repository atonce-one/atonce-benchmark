import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Artwork } from '@ds/components/Artwork';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CandidateOnboardingStepHeader } from './components/CandidateOnboardingStepHeader';

function OnboardingWelcome() {
    const goNext = () => {
        window.location.hash = 'onboarding_genres';
    };
    const skipOnboarding = () => {
        window.location.hash = '';
    };
    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <Navbar
                    showStatusBar
                    surface="transparent"
                    showBackButton={false}
                    showExtraButton
                    extraButtonText="Пропустить"
                    onExtraClick={skipOnboarding}
                />
            </Sticky>
            <Artwork
                imageSrc="/api/v0/assets/by-global-id/gid_asset_bab2a47343dc475cb2defd68cb282b7d/content"
                alt="Кадры из фильмов и сериалов Иви"
                frame="bleed"
            />
            <CandidateOnboardingStepHeader
                stepCount={3}
                activeStep={1}
                title={'Добро пожаловать в\u00a0Иви'}
                text={'Тысячи фильмов, сериалов и\u00a0мультфильмов в\u00a0одном приложении'}
            />
            <Section spacingTop={2} spacingBottom={8}>
                <Button style="primary" size={48} fullWidth label="Начать" onClick={goNext} />
            </Section>
        </>
    );
}

export { OnboardingWelcome };
