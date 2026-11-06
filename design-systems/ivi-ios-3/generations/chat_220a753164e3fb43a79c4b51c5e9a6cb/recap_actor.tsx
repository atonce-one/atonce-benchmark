import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { Section } from '@ds/components/Section';
import { Avatar } from '@ds/components/Avatar';

/**
 * ## Page: Recap — Favourite actor
 *
 * Story card 4 of 6 of «Your year on ivi»: the actor watched most, a big round photo,
 * the name and the number of titles together.
 */
function RecapActorScreen() {
    return (
        <>
            <Sticky side="top">
                <StatusBar layout="compact" surface="transparent" />
                <div className="flex gap-1 px-4 pt-2 pb-2" aria-label="Story 4 of 6">
                    <div className="h-0.5 flex-1 rounded-full bg-surface-brand-primary" />
                    <div className="h-0.5 flex-1 rounded-full bg-surface-brand-primary" />
                    <div className="h-0.5 flex-1 rounded-full bg-surface-brand-primary" />
                    <div className="h-0.5 flex-1 rounded-full bg-surface-base-plate overflow-hidden" aria-current="step">
                        <div className="h-0.5 rounded-full bg-surface-brand-primary" style={{ width: '50%' }} />
                    </div>
                    <div className="h-0.5 flex-1 rounded-full bg-surface-base-plate" />
                    <div className="h-0.5 flex-1 rounded-full bg-surface-base-plate" />
                </div>
            </Sticky>

            <Section spacingTop={12} spacingBottom={12} gap="Wide" className="items-center text-center">
                <p className="text-body-l font-medium text-text-base-secondary">Your favourite actor this year</p>
                <div className="flex w-full justify-center">
                    <Avatar
                        size="raven"
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_c553b65ea19b47e788a99ed5957f1f7e/content"
                        alt="Alexander Petrov"
                    />
                </div>
                <h1 className="text-title-xl font-bold text-text-base-primary">Alexander Petrov</h1>
                <p className="text-display font-bold text-text-base-primary">9{'\u00A0'}titles</p>
                <p className="text-body-l text-text-base-secondary">27{'\u00A0'}hours together</p>
            </Section>
        </>
    );
}

export { RecapActorScreen };
