import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { PlayerIcon } from '@ds/components/PlayerIcon';
import { PlayerSecondaryIcon } from '@ds/components/PlayerSecondaryIcon';
import { ArrowIcon } from '@ds/components/ArrowIcon';
import { runtimeVars } from '@ds/components/internal/runtime';

/**
 * ## Page: player_controls
 *
 * Full-screen episode player with the controls overlay visible while scrubbing:
 * top bar, ±10s seek around a large pause control, a scrubber with a thumbnail
 * preview above the knob, and the quick actions row.
 */

const POSTER = '/api/v0/assets/by-global-id/gid_asset_3065372adc424511bba82e3981c51804/content';

function PlayerControlsScreen() {
    const progress = (24 * 60 + 18) / (52 * 60 + 40);
    const progressWidth = `${(progress * 100).toFixed(2)}%`;

    return (
        <>
            <Sticky side="top" disableBodyPadding zIndex={20}>
                <StatusBar layout="compact" surface="transparent" />
            </Sticky>

            <div className="fixed inset-0 overflow-hidden bg-surface-base-fullscreen font-sans text-text-base-primary">
                <img src={POSTER} alt="Still from Two Captains" className="absolute inset-0 w-full h-full object-cover" />

                <div className="absolute inset-x-0 top-0 h-1/3 bg-linear-to-b from-scrim-base-soft to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-scrim-base-strong to-transparent pointer-events-none" />

                <div className="absolute inset-0 flex flex-col justify-between pt-14 pb-8">
                    <div className="flex items-center gap-3 px-4 pt-2">
                        <button type="button" aria-label="Back" className="flex items-center justify-center size-10 rounded-full text-icon-base-primary tap-highlight-transparent">
                            <ArrowIcon name="left" />
                        </button>
                        <div className="flex flex-col flex-1 min-w-0">
                            <span className="text-body-l font-bold truncate">Two Captains</span>
                            <span className="text-caption text-text-base-secondary truncate">S1 · E3 · The&nbsp;Oath</span>
                        </div>
                        <button type="button" aria-label="Subtitles" className="flex items-center justify-center size-10 rounded-full text-icon-base-primary">
                            <PlayerSecondaryIcon name="subtitles" size={20} />
                        </button>
                        <button type="button" aria-label="Settings" className="flex items-center justify-center size-10 rounded-full text-icon-base-primary">
                            <PlayerSecondaryIcon name="settings" size={20} />
                        </button>
                    </div>

                    <div className="flex items-center justify-center gap-12 text-icon-base-primary">
                        <button type="button" aria-label="Back 10 seconds" className="flex items-center justify-center size-14 rounded-full">
                            <PlayerIcon name="backward" size={40} />
                        </button>
                        <button type="button" aria-label="Pause" className="flex items-center justify-center size-20 rounded-full bg-surface-base-plate">
                            <PlayerIcon name="pause" size={56} />
                        </button>
                        <button type="button" aria-label="Forward 10 seconds" className="flex items-center justify-center size-14 rounded-full">
                            <PlayerIcon name="forward" size={40} />
                        </button>
                    </div>

                    <div className="flex flex-col gap-6 px-4">
                        <div className="flex flex-col gap-3">
                            <div className="flex">
                                <div className="shrink-0 w-runtime" style={runtimeVars({ width: progressWidth })} />
                                <div className="flex flex-col items-center gap-1 -translate-x-1/2">
                                    <img src={POSTER} alt="Preview at 24:18" className="w-20 h-12 rounded-sm object-cover border border-border-overlay-primary" />
                                    <span className="px-1.5 py-0.5 rounded-sm bg-scrim-base-soft text-footnote font-medium">24:18</span>
                                </div>
                            </div>
                            <div className="relative h-4 flex items-center">
                                <div className="absolute inset-x-0 h-1 rounded-full bg-surface-base-selected" />
                                <div className="relative h-1 w-runtime rounded-full bg-surface-brand-primary" style={runtimeVars({ width: progressWidth })}>
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 size-4 rounded-full bg-text-base-primary" />
                                </div>
                            </div>
                            <div className="flex items-center justify-between text-caption text-text-base-secondary">
                                <span>24:18</span>
                                <span>−28:22</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-4 gap-2 text-icon-base-primary">
                            <button type="button" className="flex flex-col items-center gap-1">
                                <PlayerSecondaryIcon name="subtitles_solid" size={20} />
                                <span className="text-label text-text-base-secondary text-center">Audio &amp; subtitles</span>
                            </button>
                            <button type="button" className="flex flex-col items-center gap-1">
                                <PlayerSecondaryIcon name="speed" size={20} />
                                <span className="text-label text-text-base-secondary text-center">Quality &amp; speed</span>
                            </button>
                            <button type="button" className="flex flex-col items-center gap-1">
                                <PlayerSecondaryIcon name="series" size={20} />
                                <span className="text-label text-text-base-secondary text-center">Episodes</span>
                            </button>
                            <button type="button" className="flex flex-col items-center gap-1">
                                <PlayerIcon name="next" size={20} />
                                <span className="text-label text-text-base-secondary text-center">Next episode</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export { PlayerControlsScreen };
