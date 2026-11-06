import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { Section } from '@ds/components/Section';
import { PosterApp } from '@ds/components/PosterApp';
import { CandidateStoryProgress } from './components/CandidateStoryProgress';

/**
 * ## Page: Recap — most-watched series
 *
 * Story card 3 of 6 of «Your year on ivi»: a large poster, the series title and two big numbers.
 */
function RecapSeriesScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20}>
        <StatusBar layout="compact" surface="transparent" />
        <CandidateStoryProgress label="Story 3 of 6" progress={2.5} />
      </Sticky>
      <Section spacingTop={6} spacingBottom={4} gap="Small">
        <p className="text-center font-sans text-body-l font-medium text-text-base-secondary">Your most-watched series</p>
      </Section>
      <Section spacingTop={0} spacingBottom={6} gap="Medium" className="items-center">
        <div className="flex w-full justify-center">
          <PosterApp
            format="poster"
            rank={1}
            width={240}
            loading="eager"
            imageSrc="/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content"
            alt="Два капитана poster"
          />
        </div>
        <h1 className="text-center font-sans text-title-l font-bold text-text-base-primary">Два капитана</h1>
      </Section>
      <Section spacingTop={2} spacingBottom={12} gap="None">
        <div className="flex justify-center gap-12">
          <div className="flex flex-col items-center gap-1">
            <span className="font-sans text-display font-bold text-text-brand-primary">48</span>
            <span className="font-sans text-callout font-medium text-text-base-tertiary">episodes</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="font-sans text-display font-bold text-text-base-primary">41</span>
            <span className="font-sans text-callout font-medium text-text-base-tertiary">hours</span>
          </div>
        </div>
      </Section>
    </>
  );
}

export { RecapSeriesScreen };
