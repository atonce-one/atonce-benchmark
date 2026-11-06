import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { CandidateRecapCard } from './components/CandidateRecapCard';

type RecapCardScreenProps = {
    /** Leads to player_resumed. */
    onResume?: () => void;
    /** Skips the recap and also resumes playback (player_resumed). */
    onSkip?: () => void;
};

/**
 * ## Page: Recap card
 *
 * Screen 3 of 4 in the resume-playback flow. The status bar is pinned at the top; the body is
 * one recap card covering 41:48–42:18 of The Quiet Hour S1E4 with Jump back in and Skip recap.
 * Both actions resume playback.
 */
function RecapCardScreen({ onResume, onSkip }: RecapCardScreenProps) {
    const handleResume = () => {
        onResume?.();
    };
    const handleSkip = () => {
        if (onSkip) {
            onSkip();
        } else {
            onResume?.();
        }
    };

    return (
        <>
            <Sticky side="top">
                <StatusBar />
            </Sticky>

            <CandidateRecapCard
                spacingTop={4}
                imageSrc="/api/v0/assets/by-global-id/gid_asset_c451f0de4eb1477ea0e1bb77384a3ed2/content"
                overline="Last 30 seconds"
                range="41:48–42:18"
                recap="Anna finds the unsigned letter in the clinic archive just as the lights go out."
                primaryLabel="Jump back in"
                secondaryLabel="Skip recap"
                onResume={handleResume}
                onSkip={handleSkip}
            />
        </>
    );
}

export { RecapCardScreen };
