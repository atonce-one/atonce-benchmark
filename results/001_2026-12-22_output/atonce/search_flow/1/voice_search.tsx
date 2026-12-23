import { useState } from 'react';
import { Button } from '@ds/components/Button';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateVoiceListening } from './components/CandidateVoiceListening';

/**
 * ## Page: Voice search
 *
 * The listening state of voice search: the status, the phrase recognised so far, the live waveform
 * and the microphone that pauses and resumes. One pinned button searches for the phrase.
 */
function VoiceSearchScreen() {
    const [listening, setListening] = useState(true);

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showBackButton={false}
                    showTitle={false}
                    showExtraButton
                    extraButtonIcon="close"
                    onExtraClick={() => {
                        window.location.hash = 'search_start';
                    }}
                />
            </Sticky>
            <CandidateVoiceListening
                text="Movies like"
                uncertainText="The Matrix"
                prompt="Say a title, a name or a genre"
                listening={listening}
                onListeningChange={setListening}
                waitingStatus="Listening"
                listeningStatus="Listening"
                pausedStatus="Paused"
                pauseLabel="Pause listening"
                resumeLabel="Resume listening"
                fill="viewport"
                spacingBottom={8}
            />
            <Sticky side="bottom">
                <Section background="Primary" spacingTop={2}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Search"
                        onClick={() => {
                            window.location.hash = 'search_results';
                        }}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { VoiceSearchScreen };
