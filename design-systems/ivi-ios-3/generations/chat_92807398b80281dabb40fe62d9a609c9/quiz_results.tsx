import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Widget } from '@ds/components/Widget';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import { CandidateQuizScore } from './components/CandidateQuizScore';

function QuizResults() {
    const [claimed, setClaimed] = useState(false);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    size="small"
                    showStatusBar
                    showBackButton={false}
                    showTitle
                    title="Daily movie quiz"
                    showCloseButton
                    closeButtonPosition="left"
                    onCloseClick={() => {
                        window.location.hash = 'quiz_home';
                    }}
                    surface="opaque"
                />
            </Sticky>
            <CandidateQuizScore
                score={4}
                total={5}
                caption="correct answers"
                points="420"
                pointsLabel="points"
                streak="6 days"
                streakLabel="streak"
                days={7}
                streakDays={6}
                spacingTop={8}
                spacingBottom={8}
            />
            <Widget
                title="3 free days of ivi"
                subtitle="Added to your subscription after you claim it"
                buttonLabel={claimed ? 'Reward claimed' : 'Claim reward'}
                buttonVariant="Primary"
                buttonDisabled={claimed}
                onAction={() => {
                    if (!claimed) setClaimed(true);
                }}
            />
            <Section spacingTop={4} spacingBottom={8}>
                <Button
                    style="secondaryOverlay"
                    size={48}
                    fullWidth
                    label="See friends leaderboard"
                    onClick={() => {
                        window.location.hash = 'quiz_leaderboard';
                    }}
                />
            </Section>
        </>
    );
}

export { QuizResults };
