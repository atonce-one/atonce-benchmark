import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateOnboardingStep } from './components/CandidateOnboardingStep';

type OnboardingReadyProps = {
    onBackClick?: () => void;
    onFinish?: () => void;
};

const OnboardingReady = ({ onBackClick, onFinish }: OnboardingReadyProps) => (
    <>
        <Sticky side="top" stackChildren={false}>
            <Navbar showStatusBar showBackButton backButtonText="Назад" onBackClick={onBackClick} />
        </Sticky>
        <CandidateOnboardingStep
            imageSrc="/api/v0/assets/by-global-id/gid_asset_9c72d35be8ae40318732295a5d4e079e/content"
            imageAlt=""
            title="Смотрите где удобно"
            description="На телевизоре, телефоне и планшете. Скачивайте и смотрите без интернета."
            stepsCount={3}
            activeStep={2}
            ctaLabel="Начать смотреть"
            onCtaClick={onFinish}
            ctaHref={onFinish ? undefined : '/'}
        />
        <Sticky side="bottom" disableBodyPadding stackChildren={false}>
            <TabBarApp variant="indicatorOnly" />
        </Sticky>
    </>
);

export default OnboardingReady;
export { OnboardingReady };
