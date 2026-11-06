import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Section } from '@ds/components/Section';
import { Avatar } from '@ds/components/Avatar';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding Profile Name
 *
 * First step of profile onboarding: the viewer enters a name, the avatar shows its first letter.
 * One field, one primary button that stays disabled until the name is filled.
 */
function OnboardingProfileNameScreen() {
    const [name, setName] = useState('');
    const trimmed = name.trim();
    const letter = trimmed ? trimmed.charAt(0).toUpperCase() : '?';
    const isEmpty = trimmed.length === 0;

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showNavigation
                    showBackButton
                    onBackClick={() => window.history.back()}
                />
            </Sticky>

            <Section spacingTop={2} spacingBottom={6}>
                <div className="flex justify-center">
                    <SlidePoints count={3} activeIndex={0} label="Шаг 1 из 3" />
                </div>
            </Section>

            <Section gap="Medium" spacingBottom={6}>
                <div className="flex justify-center">
                    <Avatar size="flare" letter={letter} name={trimmed || undefined} alt={trimmed || 'Аватар'} />
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                    <h1 className="font-sans font-bold text-title-s text-text-base-primary">Как тебя зовут?</h1>
                    <p className="font-sans font-regular text-body text-text-base-secondary">
                        Имя увидят те, с&nbsp;кем ты делишься подпиской
                    </p>
                </div>
            </Section>

            <Section gap="Wide">
                <Input
                    floatingLabel
                    placeholder="Имя"
                    value={name}
                    onChange={setName}
                    ariaLabel="Имя"
                />
                <Button
                    label="Далее"
                    style="primary"
                    size={56}
                    fullWidth
                    disabled={isEmpty}
                    state={isEmpty ? 'disabled' : 'idle'}
                    href={isEmpty ? undefined : 'onboarding_avatar'}
                />
            </Section>
        </>
    );
}

export { OnboardingProfileNameScreen };
