import React, { useState } from 'react';
import { Avatar } from '@ds/components/Avatar';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Input } from '@ds/components/Input';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Sticky } from '@ds/components/Sticky';

type OnboardingProfileProps = {
    onBackClick?: () => void;
    onClick?: (name: string) => void;
};

/**
 * ## Page: Onboarding profile
 *
 * Onboarding, step 3 of 3. One name field, a live initial avatar and one finish button.
 */
function OnboardingProfileScreen({ onBackClick, onClick }: OnboardingProfileProps = {}) {
    const [name, setName] = useState('');
    const trimmed = name.trim();
    const letter = trimmed ? trimmed.charAt(0).toUpperCase() : '';

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="transparent" showBackButton onBackClick={onBackClick} />
            </Sticky>

            <Section gap="Small" spacingTop={2} spacingBottom={4}>
                <BlockHeader header="Как вас зовут" size="page" arrowMode="none" />
                <SlidePoints count={3} activeIndex={2} label="Шаг 3 из 3" />
            </Section>

            <Section gap="Small" spacingBottom={4}>
                <Avatar size="gatsby" letter={letter} alt={letter ? `Аватар ${letter}` : 'Аватар профиля'} className="self-center" />
                <Input
                    floatingLabel={false}
                    value={name}
                    onChange={setName}
                    placeholder="Имя"
                    ariaLabel="Имя"
                />
            </Section>

            <Sticky side="bottom">
                <Section spacingTop={2} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Начать смотреть"
                        disabled={!trimmed}
                        onClick={() => onClick?.(trimmed)}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export default OnboardingProfileScreen;
export { OnboardingProfileScreen };
