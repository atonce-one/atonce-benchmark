import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CandidateMoodTileGrid } from './components/CandidateMoodTileGrid';

function QuickPickMood() {
    const [selectedMood, setSelectedMood] = useState<number>(0);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    onBackClick={() => {
                        window.location.href = './quick_pick_home';
                    }}
                    showTitle
                    title="What to watch tonight?"
                    size="small"
                />
            </Sticky>
            <CandidateMoodTileGrid
                header="What's your mood?"
                subheader="Pick one and we'll find something for tonight"
                selectedIndex={selectedMood}
                onSelect={setSelectedMood}
                aspect="portrait"
                spacingTop={4}
                spacingBottom={4}
                items={[
                    { label: 'Cozy', iconName: 'cookie', tint: '#b35a2e' },
                    { label: 'Thrilling', iconName: 'thriller', tint: '#7a1026' },
                    { label: 'Funny', iconName: 'happy_face', tint: '#c98a00' },
                    { label: 'Mind-bending', iconName: 'whirlpool', tint: '#3a2a8f' },
                    { label: 'Romantic', iconName: 'melodrama', tint: '#a3245c' },
                    { label: 'Family', iconName: 'family', tint: '#1f7a4c' },
                ]}
            />
            <Section spacingTop={2} spacingBottom={8}>
                <Button style="primary" size={48} fullWidth label="Next" href="./quick_pick_filters" />
            </Section>
        </>
    );
}

export default QuickPickMood;
export { QuickPickMood };
