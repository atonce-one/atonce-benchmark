import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateOnboardingStep } from './components/CandidateOnboardingStep';

type OnboardingDownloadsProps = {
    onExtraClick?: () => void;
};

const goTo = (page: string) => {
    if (typeof window !== 'undefined') {
        window.location.assign(`./${page}`);
    }
};

function OnboardingDownloads({ onExtraClick }: OnboardingDownloadsProps) {
    return (
        <>
            <Sticky side="top" disableBodyPadding>
                <Navbar
                    surface="transparent"
                    showStatusBar
                    showBackButton
                    onBackClick={() => goTo('onboarding_welcome')}
                    showExtraButton
                    extraButtonText="Пропустить"
                    onExtraClick={onExtraClick}
                />
            </Sticky>

            <CandidateOnboardingStep
                imageSrc="/api/v0/assets/by-global-id/gid_asset_edde0da703d145aa882b85ba710b8849/content"
                imageAlt="Человек смотрит сериал на телефоне в дороге"
                title="Смотрите без интернета"
                description="Скачивайте фильмы и серии на устройство и смотрите в дороге"
                stepCount={3}
                activeStep={1}
                ctaLabel="Далее"
                onCtaClick={() => goTo('onboarding_profiles')}
            />

            <Sticky side="bottom">
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export { OnboardingDownloads };
