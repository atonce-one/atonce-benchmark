import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { Section } from '@ds/components/Section';
import { GenreIcon } from '@ds/components/GenreIcon';
import { PosterApp } from '@ds/components/PosterApp';
import { Avatar } from '@ds/components/Avatar';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Recap summary
 *
 * Story card 6 of 6 of «Your year on ivi»: one summary plate with all five stats
 * and a single full-width Share button.
 */
function RecapSummaryScreen() {
    return (
        <>
            <Sticky side="top">
                <StatusBar layout="compact" surface="transparent" />
                <div className="flex gap-1 px-4 pt-2 pb-2" aria-label="Story 6 of 6">
                    <div className="h-0.5 flex-1 rounded-full bg-surface-brand-primary" />
                    <div className="h-0.5 flex-1 rounded-full bg-surface-brand-primary" />
                    <div className="h-0.5 flex-1 rounded-full bg-surface-brand-primary" />
                    <div className="h-0.5 flex-1 rounded-full bg-surface-brand-primary" />
                    <div className="h-0.5 flex-1 rounded-full bg-surface-brand-primary" />
                    <div className="h-0.5 flex-1 rounded-full bg-surface-brand-primary" />
                </div>
            </Sticky>

            <Section spacingTop={6} spacingBottom={6} gap="Wide">
                <div className="flex flex-col gap-6 rounded-lg bg-surface-base-plate p-5">
                    <div className="flex flex-col gap-2">
                        <span className="font-bold text-title-m text-text-base-primary">Your year on ivi</span>
                        <span className="font-bold text-hero text-text-brand-primary">1 248</span>
                        <span className="font-medium text-body-l text-text-base-secondary">hours watched</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-2 rounded-md bg-surface-base-plate p-3">
                            <GenreIcon name="thriller" size={32} />
                            <span className="text-footnote text-text-base-tertiary">Top genre</span>
                            <span className="font-bold text-subtitle text-text-base-primary">Thriller</span>
                        </div>

                        <div className="flex flex-col gap-2 rounded-md bg-surface-base-plate p-3">
                            <span className="text-footnote text-text-base-tertiary">Binge record</span>
                            <span className="font-bold text-title-s text-text-base-primary">11 episodes</span>
                            <span className="text-callout text-text-base-secondary">3 January</span>
                        </div>

                        <div className="flex flex-col gap-2 rounded-md bg-surface-base-plate p-3">
                            <div className="w-14 shrink-0">
                                <PosterApp
                                    imageSrc="/api/v0/assets/by-global-id/gid_asset_cd412f3d6c6c4c39beaa46bc7d0adc5a/content"
                                    alt="Poster of Два капитана"
                                    width={56}
                                    className="w-14"
                                />
                            </div>
                            <span className="text-footnote text-text-base-tertiary">Top series</span>
                            <span className="font-bold text-body-l text-text-base-primary">Два капитана</span>
                        </div>

                        <div className="flex flex-col gap-2 rounded-md bg-surface-base-plate p-3">
                            <Avatar
                                size="eros"
                                imageSrc="/api/v0/assets/by-global-id/gid_asset_d7efe509350a4ac893950a9a560f44b5/content"
                                alt="Александр Петров"
                            />
                            <span className="text-footnote text-text-base-tertiary">Favourite actor</span>
                            <span className="font-bold text-body-l text-text-base-primary">Александр Петров</span>
                        </div>
                    </div>
                </div>

                <Button
                    label="Share"
                    style="primary"
                    size={56}
                    fullWidth
                    iconMode="withIcon"
                    icon={<DefaultIcon name="share" size={20} />}
                />
            </Section>
        </>
    );
}

export { RecapSummaryScreen };
