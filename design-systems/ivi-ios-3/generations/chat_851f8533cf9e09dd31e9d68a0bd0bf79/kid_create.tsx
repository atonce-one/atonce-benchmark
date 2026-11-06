import React, { useState } from 'react';
import { Sheet } from '@ds/components/Sheet';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';

function goTo(pageId: string) {
    if (typeof window !== 'undefined') {
        window.location.href = `./${pageId}`;
    }
}

export default function KidCreateScreen() {
    const [name, setName] = useState('');
    const canContinue = name.trim().length > 0;

    return (
        <>
            <Sheet
                top={
                    <Navbar
                        showStatusBar
                        surface="transparent"
                        showBackButton
                        backButtonText="Назад"
                        onBackClick={() => goTo('kids_onboarding')}
                    />
                }
            >
                <Section gap="Small" spacingTop={2} spacingBottom={6}>
                    <BlockHeader header="Как зовут ребёнка" size="section" arrowMode="none" />
                    <Input
                        floatingLabel
                        placeholder="Имя"
                        ariaLabel="Имя"
                        value={name}
                        onChange={setName}
                    />
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Продолжить"
                        disabled={!canContinue}
                        onClick={() => {
                            if (canContinue) goTo('kid_age');
                        }}
                    />
                </Section>
            </Sheet>
        </>
    );
}

export { KidCreateScreen };
