import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateOnboardingStep } from './components/CandidateOnboardingStep';

type OnboardingProfilesProps = {
    onBack?: () => void;
    onFinish?: () => void;
};

function OnboardingProfiles({ onBack, onFinish }: OnboardingProfilesProps) {
    const handleBack = () => {
        if (onBack) {
            onBack();
            return;
        }
        if (typeof window !== 'undefined') {
            window.location.assign('./onboarding_downloads');
        }
    };

    const handleFinish = () => {
        if (onFinish) {
            onFinish();
            return;
        }
        if (typeof window !== 'undefined') {
            window.location.assign('/');
        }
    };

    return (
        <>
            <Sticky side="top" disableBodyPadding>
                <Navbar
                    surface="transparent"
                    showStatusBar
                    showBackButton
                    showExtraButton={false}
                    onBackClick={handleBack}
                />
            </Sticky>

            <CandidateOnboardingStep
                imageSrc="/api/v0/assets/by-global-id/gid_asset_ebdd3a62f8e9417cb8f0bf9664df7e65/content"
                imageAlt="Семья вместе смотрит фильм дома"
                title="Профили для всей семьи"
                description="Личные рекомендации для каждого и отдельный детский профиль"
                stepCount={3}
                activeStep={2}
                ctaLabel="Начать смотреть"
                onCtaClick={handleFinish}
            />

            <Sticky side="bottom">
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export { OnboardingProfiles };
