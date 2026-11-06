import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Artwork } from '@ds/components/Artwork';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Quiz answer feedback
 *
 * Question 3 of 5 revealed: the sharp Dune still, the result overline,
 * the Dune title card with Watch now, and Next question leading to the results.
 */
function QuizFeedback() {
    const [isCorrect, setIsCorrect] = useState(true);

    const onPlay = () => {
        // Demo: playback starts here.
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    size="small"
                    surface="opaque"
                    showStatusBar
                    showBackButton={false}
                    showCloseButton
                    closeButtonPosition="left"
                    onCloseClick={() => {
                        window.location.hash = 'quiz_home';
                    }}
                    showTitle
                    title="Question 3 of 5"
                />
            </Sticky>
            <Artwork
                imageSrc="/api/v0/assets/by-global-id/gid_asset_a53b86adf274497c92031debfd868b97/content"
                alt="Desert planet scene from Dune"
                frame="bleed"
            />
            <SeriesMetadataAndCta
                layout="detail"
                overline={isCorrect ? 'Correct! +100 points' : "Not quite — it's Dune"}
                title="Dune"
                rating="8.1"
                meta={['2021', '12+', '2 h 35 min']}
                genres={['Sci-fi']}
                description="Paul Atreides travels to the deadly desert planet Arrakis to protect his family and his people."
                ctaTitle="Watch now"
                ctaSubtitle=""
                onPlay={onPlay}
            />
            <Section spacingTop={2} spacingBottom={8} gap="Small">
                <Button
                    style="secondaryOverlay"
                    size={48}
                    fullWidth
                    label="Next question"
                    onClick={() => {
                        window.location.hash = 'quiz_results';
                    }}
                />
                <Button
                    style="tertiarySubtle"
                    size={40}
                    fullWidth
                    label={isCorrect ? 'Show wrong answer state' : 'Show correct answer state'}
                    onClick={() => setIsCorrect((v) => !v)}
                />
            </Section>
        </>
    );
}

export { QuizFeedback };
