import { useEffect, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CandidateVoiceListening } from './components/CandidateVoiceListening';

const CONFIRMED_WORDS = 'movies with Tom Hanks';
const UNCERTAIN_WORDS = 'from the nineties';
const CONFIRM_DELAY_MS = 6000;

/**
 * ## Page: Voice search
 *
 * The app is listening: status, recognised text, live waveform, microphone and search.
 * The uncertain words become confirmed in place after a moment of listening.
 */
function VoiceSearchScreen() {
    const [state, setState] = useState<'listening' | 'paused' | 'nothingHeard'>('listening');
    const [confirmed, setConfirmed] = useState(false);

    useEffect(() => {
        if (state !== 'listening' || confirmed) {
            return undefined;
        }
        const timer = window.setTimeout(() => setConfirmed(true), CONFIRM_DELAY_MS);
        return () => window.clearTimeout(timer);
    }, [state, confirmed]);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="transparent"
                    size="large"
                    style="title"
                    showTitle={false}
                    showBackButton={false}
                    showCloseButton
                    closeButtonPosition="right"
                    className="justify-end"
                    onCloseClick={() => {
                        window.location.hash = 'search_start';
                    }}
                />
            </Sticky>

            <CandidateVoiceListening
                state={state}
                onStateChange={setState}
                text={confirmed ? `${CONFIRMED_WORDS} ${UNCERTAIN_WORDS}` : CONFIRMED_WORDS}
                pendingText={confirmed ? '' : UNCERTAIN_WORDS}
                listeningTitle="Listening"
                pausedTitle="Paused"
                nothingHeardTitle="Didn’t catch that"
                hint="Say a title, a name or a genre"
                retryHint="Try again"
                searchLabel="Search"
                pauseAriaLabel="Pause listening"
                resumeAriaLabel="Resume listening"
                onSearch={() => {
                    window.location.hash = 'search_results';
                }}
            />
        </>
    );
}

export { VoiceSearchScreen };
