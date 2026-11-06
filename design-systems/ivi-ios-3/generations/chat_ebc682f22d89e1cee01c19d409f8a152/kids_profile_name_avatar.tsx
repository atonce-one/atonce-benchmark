import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Avatar } from '@ds/components/Avatar';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';
import { CandidateProfileAvatarGrid } from './components/CandidateProfileAvatarGrid';

const LETTERS: Record<string, { title: string; letter: string }> = {
    fox: { title: 'Fox', letter: 'F' },
    robot: { title: 'Robot', letter: 'R' },
    dinosaur: { title: 'Dinosaur', letter: 'D' },
    unicorn: { title: 'Unicorn', letter: 'U' },
    astronaut: { title: 'Astronaut', letter: 'A' },
    cat: { title: 'Cat', letter: 'C' },
    owl: { title: 'Owl', letter: 'O' },
    dragon: { title: 'Dragon', letter: 'D' },
};

export default function KidsProfileNameAvatar() {
    const [name, setName] = useState('');
    const [touched, setTouched] = useState(false);
    const [character, setCharacter] = useState('fox');

    const isEmpty = name.trim().length === 0;
    const showError = touched && isEmpty;
    const selected = LETTERS[character] ?? LETTERS.fox;

    const handleNameChange = (value: string) => {
        setName(value);
        if (value.length > 0) setTouched(true);
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    size="small"
                    showStatusBar
                    showBackButton
                    onBackClick={() => window.history.back()}
                    showTitle
                    title="Kids profile"
                />
            </Sticky>

            <Section spacingTop={6} spacingBottom={8} gap="Wide">
                <div className="flex justify-center">
                    <Avatar size="gatsby" letter={selected.letter} name={selected.title} alt={selected.title} />
                </div>
                <Input
                    floatingLabel
                    placeholder="Child's name"
                    ariaLabel="Child's name"
                    value={name}
                    onChange={handleNameChange}
                    reaction={showError ? 'error' : 'normal'}
                    hasCaption={showError}
                    caption={showError ? 'Enter a name' : undefined}
                />
            </Section>

            <CandidateProfileAvatarGrid
                header="Choose a character"
                mode="select"
                size={72}
                value={character}
                onChange={setCharacter}
                spacingBottom={8}
                items={[
                    { id: 'fox', title: 'Fox', letter: 'F' },
                    { id: 'robot', title: 'Robot', letter: 'R' },
                    { id: 'dinosaur', title: 'Dinosaur', letter: 'D' },
                    { id: 'unicorn', title: 'Unicorn', letter: 'U' },
                    { id: 'astronaut', title: 'Astronaut', letter: 'A' },
                    { id: 'cat', title: 'Cat', letter: 'C' },
                    { id: 'owl', title: 'Owl', letter: 'O' },
                    { id: 'dragon', title: 'Dragon', letter: 'D' },
                ]}
            />

            <Sticky side="bottom">
                <Section spacingTop={3} spacingBottom={6}>
                    <Button
                        style="primary"
                        size={56}
                        fullWidth
                        label="Continue"
                        disabled={isEmpty}
                        state={isEmpty ? 'disabled' : 'idle'}
                        onClick={() => undefined}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { KidsProfileNameAvatar };
