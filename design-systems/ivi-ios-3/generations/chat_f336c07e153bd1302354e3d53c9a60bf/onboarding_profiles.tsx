import { CandidateOnboardingTopBar } from './components/CandidateOnboardingTopBar';
import { CandidateOnboardingSlide } from './components/CandidateOnboardingSlide';
import { CandidateOnboardingPager } from './components/CandidateOnboardingPager';
import { CandidateOnboardingActions } from './components/CandidateOnboardingActions';

/**
 * ## Page: Onboarding — step 3, profiles
 *
 * Final onboarding step: family profiles and a kids profile, then the primary start button.
 */
function OnboardingProfilesScreen() {
    return (
        <>
            <CandidateOnboardingTopBar />
            <CandidateOnboardingSlide
                title="Иви для всей семьи"
                description="Создайте до пяти профилей со своими рекомендациями и детский профиль с безопасным контентом"
            />
            <CandidateOnboardingPager count={3} activeIndex={2} />
            <CandidateOnboardingActions
                primaryLabel="Начать смотреть"
                secondaryLabel="У меня уже есть аккаунт"
            />
        </>
    );
}

export { OnboardingProfilesScreen };
