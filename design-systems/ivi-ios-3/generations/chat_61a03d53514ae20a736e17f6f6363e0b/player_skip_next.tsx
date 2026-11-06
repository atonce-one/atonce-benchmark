import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Button } from '@ds/components/Button';
import { Series } from '@ds/components/Series';
import { runtimeVars } from '@ds/components/internal/runtime';

/**
 * ## Page: player_skip_next
 *
 * Episode player with the controls hidden: only the thin progress line stays.
 * A contextual "Skip intro" blur pill sits bottom-right, and the end-credits
 * "Next episode" prompt shows the next episode still with a 7 s countdown.
 */

const POSTER = '/api/v0/assets/by-global-id/gid_asset_eaecbab7526b45ef87b1c3c8e8790772/content';
const NEXT_POSTER = '/api/v0/assets/by-global-id/gid_asset_6f2ae46fc0214bd38e550d2eb6b035fb/content';

function PlayerSkipNextScreen() {
    const countdownSeconds = 7;
    const countdownTotal = 10;
    const countdownFill = `${((countdownTotal - countdownSeconds) / countdownTotal) * 100}%`;
    const progressWidth = '96%';

    return (
        <>
            <Sticky side="top" disableBodyPadding zIndex={20}>
                <StatusBar layout="compact" surface="transparent" />
            </Sticky>

            <div className="fixed inset-0 overflow-hidden bg-surface-base-fullscreen font-sans text-text-base-primary">
                <img src={POSTER} alt="Episode still" className="absolute inset-0 w-full h-full object-cover" />

                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-scrim-base-strong to-transparent pointer-events-none" />

                <div className="absolute inset-x-0 bottom-0 flex flex-col items-end gap-4 px-4 pb-8">
                    <Button style="playerBlur" size={40} rounding="pill" label="Skip intro" />

                    <div className="flex flex-col gap-3 rounded-lg bg-scrim-base-soft p-3">
                        <Series
                            type="series"
                            posterUrl={NEXT_POSTER}
                            title="S1 · E4 · The North"
                            duration="48 min"
                            loading="eager"
                        />
                        <div className="flex items-start gap-2">
                            <Button style="player" size={40} label="Watch credits" />
                            <div className="flex flex-col gap-1">
                                <Button
                                    style="primary"
                                    size={40}
                                    label={`Next episode in ${countdownSeconds} s`}
                                />
                                <div className="h-0.5 w-full overflow-hidden rounded-full bg-surface-base-selected">
                                    <div
                                        className="h-full w-runtime rounded-full bg-surface-brand-primary"
                                        style={runtimeVars({ width: countdownFill })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative h-1 w-full rounded-full bg-surface-base-selected">
                        <div
                            className="h-1 w-runtime rounded-full bg-surface-brand-primary"
                            style={runtimeVars({ width: progressWidth })}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

export { PlayerSkipNextScreen };
