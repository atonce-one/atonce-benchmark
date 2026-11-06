import { Player } from '@ds/components/Player';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { TextBadge } from '@ds/components/TextBadge';
import { CandidateSubtitleOverlay } from './components/CandidateSubtitleOverlay';

/**
 * ## Page: Player with subtitles
 *
 * Screen 4 of 4 in the accessibility flow. Playback shows the subtitle style
 * applied in the editor and a clear sign that audio description is on.
 */
function PlayerWithAccessibility() {
    return (
        <>
            <Player
                variant="default"
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_939fdf4f1e4a4a1a883bf9d1044b5313/content"
                progress={42}
                volume="mid"
                showBadge={false}
                onBack={() => window.history.back()}
            >
                <CandidateSubtitleOverlay
                    text="I thought you had already left."
                    size="large"
                    font="default"
                    background="semi"
                    color="yellow"
                    className="inset-0 flex-col justify-end items-center pb-12"
                />
            </Player>
            <Section spacingTop={4} spacingBottom={4} gap="Tight">
                <BlockHeader
                    size="section"
                    composition="chep"
                    header="Parasite"
                    subheader="Audio description · English"
                    arrowMode="none"
                />
                <TextBadge label="AD" variant="beirut" size="medium" />
            </Section>
        </>
    );
}

export { PlayerWithAccessibility };
