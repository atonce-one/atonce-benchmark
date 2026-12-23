import { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CandidateVoiceListening } from './components/CandidateVoiceListening';

/**
 * ## Page: Voice search
 *
 * The listening state of voice search: the recognised words, the live waveform and the microphone
 * button that pauses and resumes. Close opens search_start, Show results opens live_results.
 */
function VoiceSearchScreen() {
    const [listening, setListening] = useState(true);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showTitle
                    title="Voice search"
                    showBackButton={false}
                    showExtraButton
                    extraButtonText="Close"
                    onExtraClick={() => {
                        window.location.hash = 'search_start';
                    }}
                />
            </Sticky>

            <CandidateVoiceListening
                listening={listening}
                onChange={setListening}
                confirmedText="good crime movies"
                partialText="from the nineties"
                placeholder="Say a title, a name or a genre"
                listeningStatus="Listening…"
                pausedStatus="Paused"
                pauseLabel="Pause listening"
                resumeLabel="Resume listening"
            />

            <Sticky side="bottom">
                <Section background="Primary" spacingTop={3} spacingBottom={8} gap="None">
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Show results"
                        onClick={() => {
                            window.location.hash = 'live_results';
                        }}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { VoiceSearchScreen };
