import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { SymbolIcon } from '@ds/components/SymbolIcon';

/**
 * ## Page: recap_hours
 *
 * Your year on ivi, story card 1 of 6: one huge number, the total hours watched this year.
 * Transparent status bar and story progress (6 segments, the first active) pinned on top.
 */
function RecapHoursScreen() {
    return (
        <>
            <Sticky side="top" disableBodyPadding zIndex={20}>
                <StatusBar layout="compact" surface="transparent" />
                <div className="flex items-center gap-3 px-4 pt-2 pb-2">
                    <div className="flex flex-1 items-center gap-1" aria-label="Story 1 of 6">
                        <div className="h-0.5 flex-1 rounded-full bg-text-base-primary" />
                        <div className="h-0.5 flex-1 rounded-full bg-text-base-primary/30" />
                        <div className="h-0.5 flex-1 rounded-full bg-text-base-primary/30" />
                        <div className="h-0.5 flex-1 rounded-full bg-text-base-primary/30" />
                        <div className="h-0.5 flex-1 rounded-full bg-text-base-primary/30" />
                        <div className="h-0.5 flex-1 rounded-full bg-text-base-primary/30" />
                    </div>
                    <button
                        type="button"
                        aria-label="Close"
                        className="flex items-center justify-center text-text-base-primary"
                    >
                        <SymbolIcon name="close" size={20} />
                    </button>
                </div>
            </Sticky>

            <Section
                spacingTop={0}
                spacingBottom={0}
                gap="Medium"
                className="h-shorts-viewport flex flex-col justify-center bg-linear-to-b from-surface-brand-dark via-surface-base-fullscreen to-surface-base-fullscreen"
            >
                <div className="flex items-center gap-2 text-text-brand-soft">
                    <DefaultIcon name="clock" size={32} />
                    <p className="text-title-s font-bold text-text-base-primary">Your year on ivi</p>
                </div>
                <div className="flex flex-col gap-1">
                    <p className="text-hero font-bold text-text-base-primary">1&nbsp;248</p>
                    <p className="text-title-l font-bold text-text-brand-primary">hours watched</p>
                </div>
                <div className="flex flex-col gap-2">
                    <p className="text-title-s font-bold text-text-base-primary">That's 52&nbsp;days nonstop</p>
                    <p className="text-body-l font-regular text-text-base-secondary">
                        Three times more than the average viewer
                    </p>
                </div>
            </Section>
        </>
    );
}

export default RecapHoursScreen;
export { RecapHoursScreen };
