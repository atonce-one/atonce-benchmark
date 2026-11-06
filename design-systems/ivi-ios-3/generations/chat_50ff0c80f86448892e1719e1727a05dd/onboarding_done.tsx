import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Avatar } from '@ds/components/Avatar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding Done
 *
 * Final onboarding step: the profile is ready, the first personal shelf is shown,
 * and one primary button leads to the home feed. No tab bar — last screen of the flow.
 */
function OnboardingDoneScreen() {
    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" surface="transparent" />
            </Sticky>

            <Section spacingTop={10} spacingBottom={8} gap="Medium" className="items-center text-center">
                <div className="flex w-full justify-center">
                    <Avatar
                        size="flare"
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content"
                        alt="Аватар профиля Анны"
                        name="Анна"
                        loading="eager"
                    />
                </div>
                <h1 className="font-sans font-bold text-title-m text-text-base-primary">Профиль готов, Анна!</h1>
                <p className="font-sans font-regular text-body text-text-base-secondary">Мы собрали подборку под твои вкусы</p>
            </Section>

            <PosterShelf
                variant="default"
                header="Для тебя"
                spacingBottom={10}
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/inception_2010.jpg', alt: 'Начало', ageValue: '16+' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/parasite_2019.jpg', alt: 'Паразиты', ageValue: '18+' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/the_shawshank_redemption_1994.jpg', alt: 'Побег из Шоушенка', ageValue: '16+' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/whiplash_2014.jpg', alt: 'Одержимость', ageValue: '18+' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/spirited_away_2001.jpg', alt: 'Унесённые призраками', ageValue: '6+' },
                ]}
            />

            <Section spacingBottom={8}>
                <Button label="Перейти к просмотру" style="primary" size={56} fullWidth href="./home" />
            </Section>
        </>
    );
}

export { OnboardingDoneScreen };
