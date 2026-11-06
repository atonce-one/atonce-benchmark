import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SlidePoints } from '@ds/components/SlidePoints';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding profile — name
 *
 * Step 5 of 8 of the first-launch flow, profile onboarding step 1 of 3:
 * the viewer enters a profile name. One field, one primary button.
 */
function OnboardingProfileNameScreen() {
    const [name, setName] = useState('');
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    onBackClick={() => window.history.back()}
                    showExtraButton
                    extraButtonText="Пропустить"
                />
            </Sticky>

            <Section spacingTop={4} spacingBottom={6}>
                <SlidePoints count={3} activeIndex={0} label="Шаг 1 из 3" />
            </Section>

            <Section gap="Medium" spacingBottom={6}>
                <BlockHeader
                    header="Как вас зовут?"
                    subheader="Имя увидят только участники семьи"
                    size="page"
                />
            </Section>

            <Section spacingBottom={6}>
                <Input
                    floatingLabel
                    placeholder="Имя"
                    ariaLabel="Имя"
                    value={name}
                    onChange={setName}
                />
            </Section>

            <Section spacingBottom={6}>
                <Button
                    label="Дальше"
                    style="primary"
                    size={56}
                    fullWidth
                    disabled={name.trim().length === 0}
                />
            </Section>
        </>
    );
}

export { OnboardingProfileNameScreen };
