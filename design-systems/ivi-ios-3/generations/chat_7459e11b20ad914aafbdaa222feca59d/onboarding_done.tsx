import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Avatar } from '@ds/components/Avatar';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding Done
 *
 * Step 8 of 8 of the first-launch flow: the profile is ready. Status bar without a back
 * control, the avatar chosen on step 6 with the name, a personal title, two summary rows
 * and a single pinned «Смотреть» button. No tab bar — the main screen comes next.
 */
function OnboardingDoneScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton={false} showTitle={false} />
            </Sticky>

            <Section spacingTop={8} spacingBottom={4} className="flex flex-col items-center">
                <Avatar
                    size="raven"
                    imageSrc="/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content"
                    name="Денис"
                    alt="Аватар профиля Денис"
                    loading="eager"
                />
            </Section>

            <Section spacingTop={4} spacingBottom={4}>
                <BlockHeader size="page" header="Денис, всё готово" />
                <p className="mt-2 text-base text-white/60">Подобрали фильмы и сериалы по вашим интересам</p>
            </Section>

            <CellGroup spacingTop={2} sidePadding="Default">
                <Cell title="Профиль создан" subtitle="Денис" actionType="empty" hasDivider />
                <Cell title="4 любимых жанра" subtitle="Комедии, драмы, фантастика, детективы" actionType="empty" />
            </CellGroup>

            <Sticky side="bottom">
                <Section spacingTop={4} spacingBottom={8}>
                    <Button label="Смотреть" style="primary" size={56} fullWidth />
                </Section>
            </Sticky>
        </>
    );
}

export { OnboardingDoneScreen };
