import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { CheckOption } from '@ds/components/CheckOption';
import { Button } from '@ds/components/Button';
import { CandidateOnboardingStepHeader } from './components/CandidateOnboardingStepHeader';

function OnboardingGenresScreen() {
    const [selected, setSelected] = useState<Record<string, boolean>>({
        comedy: true,
        drama: false,
        scifi: true,
        detective: false,
        cartoons: false,
    });

    const toggle = (key: string) => (checked: boolean) =>
        setSelected((prev) => ({ ...prev, [key]: checked }));

    const hasSelection = Object.values(selected).some(Boolean);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="transparent"
                    showBackButton
                    onBackClick={() => {
                        window.location.hash = 'onboarding_welcome';
                    }}
                    showExtraButton
                    extraButtonText="Пропустить"
                    onExtraClick={() => {
                        window.location.hash = '';
                    }}
                />
            </Sticky>
            <CandidateOnboardingStepHeader
                activeStep={2}
                title="Что вам нравится?"
                text="Выберите жанры — подберём фильмы под ваш вкус"
            />
            <Section gap="Tight" spacingTop={0} spacingBottom={8}>
                <CheckOption label="Комедии" checked={selected.comedy} onChange={toggle('comedy')} />
                <CheckOption label="Драмы" checked={selected.drama} onChange={toggle('drama')} />
                <CheckOption label="Фантастика" checked={selected.scifi} onChange={toggle('scifi')} />
                <CheckOption label="Детективы" checked={selected.detective} onChange={toggle('detective')} />
                <CheckOption label="Мультфильмы" checked={selected.cartoons} onChange={toggle('cartoons')} />
            </Section>
            <Section spacingTop={0} spacingBottom={8}>
                <Button
                    style="primary"
                    size={48}
                    fullWidth
                    label="Продолжить"
                    disabled={!hasSelection}
                    onClick={() => {
                        if (hasSelection) window.location.hash = 'onboarding_trial';
                    }}
                />
            </Section>
        </>
    );
}

export { OnboardingGenresScreen };
