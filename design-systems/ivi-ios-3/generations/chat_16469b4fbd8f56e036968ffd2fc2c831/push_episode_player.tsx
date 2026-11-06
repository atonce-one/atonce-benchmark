import { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Navbar } from '@ds/components/Navbar';
import { Player } from '@ds/components/Player';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';

const WALLPAPER = '/api/v0/assets/by-global-id/gid_asset_3b9bec4d073349909e561919aa44473d/content';
const EPISODE_STILL = '/api/v0/assets/by-global-id/gid_asset_17faf231854f4d79a0400c6aed838e3a/content';

/**
 * ## Page: Push notification → episode player
 *
 * Lock screen with a new-episode push; tapping the card opens the player on that episode.
 */
function PushEpisodePlayerScreen() {
    const [view, setView] = useState<'lock' | 'player'>('lock');

    if (view === 'player') {
        return (
            <>
                <Sticky side="top">
                    <Navbar showStatusBar showBackButton onBackClick={() => setView('lock')} />
                </Sticky>
                <Section sidePadding="None" spacingBottom={4}>
                    <Player
                        variant="default"
                        posterSrc={EPISODE_STILL}
                        progress={0}
                        showProgress
                        showVolumeButton
                        onBack={() => setView('lock')}
                    />
                </Section>
                <Section gap="Medium" spacingBottom={6}>
                    <div className="flex flex-col gap-1">
                        <h1 className="m-0 font-sans font-bold text-title-s text-text-base-primary">
                            Ozymandias
                        </h1>
                        <p className="m-0 font-sans text-body text-text-base-secondary">
                            Breaking Bad · Season 6, Episode 3
                        </p>
                    </div>
                    <Button style="primary" size={48} label="Watch from the start" fullWidth />
                </Section>
            </>
        );
    }

    return (
        <>
            <Sticky side="top" disableBodyPadding>
                <StatusBar surface="transparent" />
            </Sticky>
            <Section sidePadding="None">
                <div className="relative min-h-screen overflow-hidden">
                    <img
                        src={WALLPAPER}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 size-full object-cover"
                    />
                    <div className="absolute inset-0 bg-scrim-base-soft" />
                    <div className="relative min-h-screen">
                        <div className="flex flex-col items-center gap-2 pt-16 px-4">
                            <p className="m-0 font-sans text-body-l font-medium text-text-base-secondary">
                                Friday, 14 March
                            </p>
                            <p className="m-0 font-sans text-hero font-bold text-text-base-primary">
                                9:41
                            </p>
                        </div>
                        <div className="px-4 pt-12">
                            <button
                                type="button"
                                onClick={() => setView('player')}
                                aria-label="Open new episode: Ozymandias"
                                className="flex w-full items-start gap-3 rounded-lg bg-surface-base-elevated p-3 text-left font-sans active:bg-surface-base-selected"
                            >
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-surface-brand-primary text-callout font-bold text-text-base-primary">
                                    ivi
                                </span>
                                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                                    <span className="flex items-center justify-between gap-2">
                                        <span className="text-footnote font-medium uppercase text-text-base-tertiary">ivi</span>
                                        <span className="text-footnote text-text-base-tertiary">now</span>
                                    </span>
                                    <span className="text-callout font-bold text-text-base-primary">
                                        Breaking Bad · New episode
                                    </span>
                                    <span className="text-callout text-text-base-secondary">
                                        S6 E3 “Ozymandias” is ready to watch
                                    </span>
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </Section>
        </>
    );
}

export { PushEpisodePlayerScreen };
