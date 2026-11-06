import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { Section } from '@ds/components/Section';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { CandidateStoryProgress } from './components/CandidateStoryProgress';

/**
 * ## Page: Recap · Binge record
 *
 * Story card 5 of 6 of "Your year on ivi": the single day with the most viewing.
 */
function RecapBingeScreen() {
    return (
        <>
            <Sticky side="top">
                <StatusBar layout="compact" surface="transparent" />
                <CandidateStoryProgress count={6} activeIndex={4} />
            </Sticky>

            <Section spacingTop={12} spacingBottom={4} gap="Medium">
                <DefaultIcon name="marathon" size={56} />
                <p className="font-sans text-callout font-medium text-text-brand-subtle">Your binge record</p>
                <h1 className="font-sans text-title-xl font-bold text-text-base-primary">3&nbsp;January</h1>
            </Section>

            <Section spacingTop={8} spacingBottom={12} gap="Tight">
                <p className="font-sans text-hero font-bold text-text-base-primary">11</p>
                <p className="font-sans text-title-s font-bold text-text-base-primary">episodes in one day</p>
                <p className="font-sans text-body-l font-regular text-text-base-secondary">8&nbsp;h 40&nbsp;min of watching without a break</p>
            </Section>
        </>
    );
}

export { RecapBingeScreen };
