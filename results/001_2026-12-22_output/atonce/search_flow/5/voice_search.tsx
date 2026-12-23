import { useEffect, useState } from 'react';
import { Button } from '@ds/components/Button';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateVoiceListening } from './components/CandidateVoiceListening';

type VoiceState = 'listening' | 'paused' | 'recognised' | 'notRecognised';

const PHRASE = 'Movies like Project Hail Mary';
const WORD_COUNT = PHRASE.split(' ').length;
const PENDING_WORDS = 2;
// Every word is heard first; the last two are then confirmed one at a time.
const LAST_STEP = WORD_COUNT + PENDING_WORDS;

const stepDelay = (step: number) => {
    if (step === 0) return 1400;
    return step < WORD_COUNT ? 450 : 1800;
};

/**
 * ## Page: Voice search
 *
 * The app listens, shows how loud the voice is and what it has recognised so far.
 */
function VoiceSearchScreen() {
    const [voiceState, setVoiceState] = useState<VoiceState>('listening');
    const [step, setStep] = useState(WORD_COUNT);

    const heardWords = Math.min(step, WORD_COUNT);
    const pendingWords = Math.min(heardWords, PENDING_WORDS, LAST_STEP - step);
    const recognisedText =
        voiceState === 'notRecognised' ? '' : PHRASE.split(' ').slice(0, heardWords).join(' ');

    useEffect(() => {
        if (voiceState !== 'listening') return undefined;
        const timer = window.setTimeout(() => {
            const nextStep = step + 1;
            setStep(nextStep);
            if (nextStep >= LAST_STEP) setVoiceState('recognised');
        }, stepDelay(step));
        return () => window.clearTimeout(timer);
    }, [voiceState, step]);

    const handleVoiceChange = (next: VoiceState) => {
        // Resuming keeps the words; a new attempt starts from an empty phrase.
        if (next === 'listening' && voiceState !== 'paused') setStep(0);
        setVoiceState(next);
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    size="large"
                    style="title"
                    showBackButton={false}
                    // The bar has no visible title; the blank one holds the left side so the close button stays on the right.
                    showTitle
                    title={'\u00A0'}
                    showCloseButton
                    closeButtonPosition="right"
                    onCloseClick={() => {
                        window.location.hash = 'search_start';
                    }}
                />
            </Sticky>

            <CandidateVoiceListening
                text={PHRASE}
                demo={false}
                state={voiceState}
                onChange={handleVoiceChange}
                heardWords={heardWords}
                pendingWords={pendingWords}
                prompt="Say a title, an actor or a genre"
                hint=""
                listeningText="Listening…"
                pausedText="Paused. Tap the microphone to continue"
                recognisedText="Got it"
                notRecognisedText="Didn’t catch that. Tap the microphone and try again"
                pauseLabel="Pause listening"
                resumeLabel="Resume listening"
                restartLabel="Start listening again"
            />

            <Sticky side="bottom" zIndex={30}>
                <Section background="Primary" gap="Tight" spacingTop={2} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Search"
                        disabled={recognisedText === ''}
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
