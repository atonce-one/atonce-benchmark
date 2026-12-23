import { useState } from 'react';
import { Button } from '@ds/components/Button';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateVoiceListening } from './components/CandidateVoiceListening';

/**
 * ## Page: Voice search
 *
 * The listening state of the search flow: the status, the recognised text, a live waveform and the
 * microphone button, then one button that leads to the results. Recognition is simulated.
 */
function VoiceSearchScreen() {
    // The text heard so far, as the listening block reports it. The screen opens mid-phrase.
    const [recognisedText, setRecognisedText] = useState('Space movies with Matt');

    return (
        <>
            <Sticky side="top">
                {/* The blank title keeps the title slot, which holds the close button at the right edge. */}
                <Navbar
                    size="large"
                    style="title"
                    surface="opaque"
                    showStatusBar
                    showTitle
                    title={'\u00A0'}
                    showBackButton={false}
                    showCloseButton
                    closeButtonPosition="right"
                    onCloseClick={() => {
                        window.location.hash = 'search_start';
                    }}
                />
            </Sticky>

            <CandidateVoiceListening
                phrase="Space movies with Matt Damon"
                defaultState="listening"
                defaultWordCount={4}
                pendingWordCount={2}
                placeholder=""
                retryText=""
                statusLabels={{
                    waiting: 'Speak now',
                    listening: 'Listening',
                    paused: 'Paused',
                    recognised: 'Got it',
                    nothingHeard: "Didn't catch that. Tap the microphone to try again",
                }}
                actionLabels={{
                    waiting: 'Pause listening',
                    listening: 'Pause listening',
                    paused: 'Resume listening',
                    recognised: 'Resume listening',
                    nothingHeard: 'Resume listening',
                }}
                onChange={setRecognisedText}
            />

            <Sticky side="bottom">
                <Section background="Primary" spacingTop={3} spacingBottom={8} gap="None">
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Show results"
                        disabled={recognisedText.trim() === ''}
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
