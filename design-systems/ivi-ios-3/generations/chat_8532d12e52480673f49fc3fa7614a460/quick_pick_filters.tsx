import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CandidateQuickChoiceGroup } from './components/CandidateQuickChoiceGroup';

/**
 * ## Page: Quick filters
 *
 * Step 2 of 2 of the "What to watch tonight?" quick pick: time available and company,
 * then one Show picks button.
 */
export default function QuickPickFilters() {
    const [time, setTime] = useState(1);
    const [company, setCompany] = useState(1);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    onBackClick={() => {
                        window.location.href = './quick_pick_mood';
                    }}
                    showTitle
                    title="What to watch tonight?"
                />
            </Sticky>
            <CandidateQuickChoiceGroup
                header="How much time do you have?"
                options={[
                    { label: 'Under 30 min', iconName: 'clock' },
                    { label: '~1.5 h', iconName: 'clock' },
                    { label: 'A whole evening', iconName: 'marathon' },
                ]}
                selectedIndex={time}
                onSelect={setTime}
                spacingTop={4}
                spacingBottom={8}
            />
            <CandidateQuickChoiceGroup
                header="Watching with?"
                layout="grid"
                options={[
                    { label: 'Alone', iconName: 'person' },
                    { label: 'With company', iconName: 'user_add' },
                ]}
                selectedIndex={company}
                onSelect={setCompany}
                spacingTop={0}
                spacingBottom={8}
            />
            <Section spacingTop={2} spacingBottom={8}>
                <Button
                    style="primary"
                    size={56}
                    fullWidth
                    label="Show picks"
                    href="./quick_pick_results"
                />
            </Section>
        </>
    );
}

export { QuickPickFilters };
