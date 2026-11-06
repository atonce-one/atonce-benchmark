import React, { useEffect, useState } from 'react';
import { Player } from '@ds/components/Player';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Premiere detail
 *
 * An upcoming premiere: the trailer, the title, a live countdown to release and one Remind me button.
 */

function nextRelease(): number {
    const now = new Date();
    let target = new Date(now.getFullYear(), 3, 17, 21, 0, 0);
    if (target.getTime() <= now.getTime()) {
        target = new Date(now.getFullYear() + 1, 3, 17, 21, 0, 0);
    }
    return target.getTime();
}

function pad(value: number): string {
    return value < 10 ? `0${value}` : `${value}`;
}

export default function PremiereDetailScreen() {
    const [target] = useState<number>(() => nextRelease());
    const [now, setNow] = useState<number>(() => Date.now());
    const [reminderSet, setReminderSet] = useState(false);
    const [volumeOn, setVolumeOn] = useState(false);

    useEffect(() => {
        const id = window.setInterval(() => setNow(Date.now()), 1000);
        return () => window.clearInterval(id);
    }, []);

    const remaining = Math.max(0, Math.floor((target - now) / 1000));
    const days = Math.floor(remaining / 86400);
    const hours = Math.floor((remaining % 86400) / 3600);
    const minutes = Math.floor((remaining % 3600) / 60);
    const seconds = remaining % 60;

    return (
        <>
            <Player
                variant="series"
                posterSrc="/api/v0/assets/by-global-id/gid_asset_4b2a22bc6a3347f7b10350e1977f0e23/content"
                videoSrc="/api/v0/assets/by-global-id/gid_asset_ec28e1d0e6814f5fbbad9971671af7a3/content"
                showBackButton
                showVolumeButton
                showBadge={false}
                volume={volumeOn ? 'max' : 'off'}
                onVolumeClick={() => setVolumeOn(!volumeOn)}
                onBack={() => window.history.back()}
            />

            <div className="[&_button]:hidden">
                <SeriesMetadataAndCta
                    layout="detail"
                    overline="New season"
                    title="The 13th Clinical"
                    rating=""
                    meta={['2025', '16+', 'Season 2']}
                    genres={['Horror', 'Thriller', 'Drama']}
                    description="Doctor Pavel Volkov returns to the hospital where patients vanish at night. This season the clinic reveals what lies beneath its lower floors."
                    ctaTitle=""
                    ctaSubtitle=""
                />
            </div>

            <Section spacingTop={6} spacingBottom={4} gap="Small" ariaLabelledBy="premiere-countdown-caption">
                <p id="premiere-countdown-caption" className="text-callout text-text-base-secondary">
                    Premiere on 17&nbsp;April at&nbsp;21:00
                </p>
                <div className="grid grid-cols-4 gap-2" role="timer" aria-live="off">
                    <div className="flex flex-col items-center gap-1 rounded-md bg-surface-base-plate py-3">
                        <span className="text-title-m font-bold text-text-base-primary">{pad(days)}</span>
                        <span className="text-footnote text-text-base-secondary">days</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 rounded-md bg-surface-base-plate py-3">
                        <span className="text-title-m font-bold text-text-base-primary">{pad(hours)}</span>
                        <span className="text-footnote text-text-base-secondary">hours</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 rounded-md bg-surface-base-plate py-3">
                        <span className="text-title-m font-bold text-text-base-primary">{pad(minutes)}</span>
                        <span className="text-footnote text-text-base-secondary">min</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 rounded-md bg-surface-base-plate py-3">
                        <span className="text-title-m font-bold text-text-base-primary">{pad(seconds)}</span>
                        <span className="text-footnote text-text-base-secondary">sec</span>
                    </div>
                </div>
            </Section>

            <Section spacingTop={2} spacingBottom={8}>
                <Button
                    style="primary"
                    size={56}
                    fullWidth
                    label={reminderSet ? 'Reminder set' : 'Remind me'}
                    ariaPressed={reminderSet}
                    onClick={() => setReminderSet(!reminderSet)}
                />
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { PremiereDetailScreen };
