import React, { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { CandidateResumePrompt } from './components/CandidateResumePrompt';

type ResumePromptScreenProps = {
    /** Leads to the recap screen (recap_card). */
    onContinue?: () => void;
    /** Restarts the episode from 0:00. */
    onStartOver?: () => void;
};

// 42:18 of 1:48:00 ≈ 39% watched
const STOP_PROGRESS = 39;

function ResumePromptScreen({ onContinue, onStartOver }: ResumePromptScreenProps = {}) {
    const [progress, setProgress] = useState<number>(STOP_PROGRESS);
    const restarted = progress === 0;

    const handleContinue = () => {
        onContinue?.();
    };

    const handleStartOver = () => {
        setProgress(0);
        onStartOver?.();
    };

    return (
        <>
            <Sticky side="top">
                <StatusBar />
            </Sticky>

            <CandidateResumePrompt
                imageSrc="/api/v0/assets/by-global-id/gid_asset_f4f4f25899f84dd6848f45a021f270d8/content"
                progress={progress}
                title={restarted ? 'Starting from 0:00' : 'You left at 42:18'}
                subtitle="The Quiet Hour · Season 1, Episode 4"
                continueLabel="Continue"
                restartLabel="Start over"
                onContinue={handleContinue}
                onStartOver={handleStartOver}
            />
        </>
    );
}

export { ResumePromptScreen };
