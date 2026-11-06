import { Artwork } from '@ds/components/Artwork'
import { BlockHeader } from '@ds/components/BlockHeader'
import { Button } from '@ds/components/Button'
import { Navbar } from '@ds/components/Navbar'
import { Section } from '@ds/components/Section'
import { SlidePoints } from '@ds/components/SlidePoints'
import { Sticky } from '@ds/components/Sticky'

type OnboardingWelcomeProps = {
    onContinue?: () => void
    onSignIn?: () => void
}

const STEP_COUNT = 3
const ACTIVE_STEP = 0

function OnboardingWelcomeScreen({ onContinue, onSignIn }: OnboardingWelcomeProps = {}) {
    return (
        <>
            <Sticky side="top" disableBodyPadding>
                <Navbar showStatusBar surface="transparent" showNavigation={false} />
            </Sticky>

            <Artwork
                imageSrc="/api/v0/assets/by-global-id/gid_asset_d534722c08434600a73dd2bfca4660ca/content"
                alt="Кадры из фильмов и сериалов Иви"
                spacingTop={2}
                spacingBottom={2}
            />

            <Section gap="Tight" spacingBottom={2}>
                <BlockHeader
                    header="Кино и сериалы для вас"
                    size="page"
                    arrowMode="none"
                />
                <BlockHeader
                    header="Тысячи фильмов, сериалов и мультфильмов в одном приложении"
                    size="elsys"
                    arrowMode="none"
                />
                <SlidePoints count={STEP_COUNT} activeIndex={ACTIVE_STEP} label="Шаг 1 из 3" />
            </Section>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={4} spacingBottom={4}>
                    <Button style="primary" size={48} fullWidth label="Продолжить" onClick={onContinue} />
                    <Button style="player" size={48} fullWidth label="Уже есть аккаунт" onClick={onSignIn} />
                </Section>
            </Sticky>
        </>
    )
}

export default OnboardingWelcomeScreen
export { OnboardingWelcomeScreen }
