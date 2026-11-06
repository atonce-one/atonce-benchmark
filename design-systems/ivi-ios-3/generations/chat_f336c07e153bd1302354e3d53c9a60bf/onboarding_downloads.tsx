import { CandidateOnboardingTopBar } from './components/CandidateOnboardingTopBar';
import { CandidateOnboardingSlide } from './components/CandidateOnboardingSlide';
import { CandidateOnboardingPager } from './components/CandidateOnboardingPager';
import { CandidateOnboardingActions } from './components/CandidateOnboardingActions';

/**
 * ## Page: Onboarding — Downloads
 *
 * Шаг 2 из 3: фильмы и сериалы можно скачать и смотреть без интернета.
 */
function OnboardingDownloads() {
    return (
        <>
            <CandidateOnboardingTopBar skipLabel="Пропустить" />
            <CandidateOnboardingSlide
                imageSrc="/api/v0/assets/by-global-id/gid_asset_0d5dbc7ebc3f449a8ac71d650cfa28e9/content"
                title="Смотрите без интернета"
                description="Скачивайте фильмы и сериалы на телефон и смотрите в дороге, в самолёте или на даче"
            />
            <CandidateOnboardingPager count={3} activeIndex={1} />
            <CandidateOnboardingActions primaryLabel="Далее" />
        </>
    );
}

export { OnboardingDownloads };
