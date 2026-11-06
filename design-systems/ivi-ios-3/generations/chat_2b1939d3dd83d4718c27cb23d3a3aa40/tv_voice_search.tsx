import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CandidateVoiceSearchPanel } from './components/CandidateVoiceSearchPanel';

/**
 * ## Page: TV voice search
 *
 * Third screen of the phone-as-remote flow. Pinned Navbar with status bar, back and title;
 * the body is a single hold-to-talk voice panel. Results are shown on the TV, not on the phone.
 */
function TvVoiceSearchScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Voice search" surface="opaque" />
            </Sticky>

            <CandidateVoiceSearchPanel
                defaultState="idle"
                query="comedies with Jim Carrey"
                idleText="Hold to talk"
                listeningText="Listening…"
                recognisingText="Recognising…"
                recognisedText="Hold again to search again"
                tvStatusText="Results are on your TV"
                tvName="Living room TV"
                barCount={24}
                spacingTop={12}
            />
        </>
    );
}

export { TvVoiceSearchScreen };
