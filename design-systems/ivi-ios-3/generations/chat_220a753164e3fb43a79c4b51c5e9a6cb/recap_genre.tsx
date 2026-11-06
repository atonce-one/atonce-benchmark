import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { Section } from '@ds/components/Section';
import { GenreIcon } from '@ds/components/GenreIcon';
import { Medallion } from '@ds/components/Medallion';
import { CandidateStoryProgress } from './components/CandidateStoryProgress';

/**
 * ## Page: Recap · Top genre
 *
 * Story card 2 of 6 of «Your year on ivi»: the top genre pictogram, the genre name in huge type,
 * its share of watch time as a big number and two runner-up genre badges.
 */
function RecapGenreScreen() {
    return (
        <>
            <Sticky side="top" disableBodyPadding>
                <StatusBar layout="compact" surface="transparent" />
                <CandidateStoryProgress />
            </Sticky>

            <Section spacingTop={12} spacingBottom={0} gap="Medium">
                <span className="pt-16 text-subtitle font-medium text-text-base-secondary">Your top genre this year</span>
                <GenreIcon name="thriller" size={64} />
                <h1 className="text-display font-bold text-text-base-primary">Thriller</h1>
            </Section>

            <Section spacingTop={8} spacingBottom={0} gap="Tight">
                <span className="text-hero font-bold text-text-brand-primary">38%</span>
                <span className="text-body-l font-medium text-text-base-secondary">of your watch time went to thrillers</span>
            </Section>

            <Section spacingTop={12} spacingBottom={12} gap="Small">
                <span className="text-callout font-medium text-text-base-tertiary">Runners-up</span>
                <div className="flex gap-2">
                    <Medallion icon="genre" genre="drama" genreLabel="Drama" />
                    <Medallion icon="genre" genre="comedy" genreLabel="Comedy" />
                </div>
            </Section>
        </>
    );
}

export { RecapGenreScreen };
