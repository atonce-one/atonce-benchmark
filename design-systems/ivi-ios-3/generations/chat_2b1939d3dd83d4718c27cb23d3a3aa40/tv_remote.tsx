import React, { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { ArrowIcon } from '@ds/components/ArrowIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { PlayerIcon } from '@ds/components/PlayerIcon';
import { PlayerSecondaryIcon } from '@ds/components/PlayerSecondaryIcon';

type RemoteSwipeDirection = 'up' | 'down' | 'left' | 'right';
type PadFeedback = RemoteSwipeDirection | 'ok' | null;

type RemotePadProps = {
    touchpadHint?: string;
    isPlaying: boolean;
    volume: number;
    muted: boolean;
    seekStep?: number;
    volumeStep?: number;
    onSwipe?: (direction: RemoteSwipeDirection) => void;
    onSelect?: () => void;
    onBack?: () => void;
    onHome?: () => void;
    onPlayPause?: (playing: boolean) => void;
    onSeek?: (deltaSec: number) => void;
    onVolumeChange?: (volume: number) => void;
    onMuteChange?: (muted: boolean) => void;
};

const ARROW_NAME: Record<RemoteSwipeDirection, 'up' | 'down' | 'left_straight' | 'right'> = {
    up: 'up',
    down: 'down',
    left: 'left_straight',
    right: 'right',
};

const KEY_DIRECTION: Record<string, RemoteSwipeDirection> = {
    ArrowUp: 'up',
    ArrowDown: 'down',
    ArrowLeft: 'left',
    ArrowRight: 'right',
};

const LEVEL_SEGMENTS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
const SWIPE_THRESHOLD = 24;
const FEEDBACK_MS = 600;
const TOAST_MS = 900;

const clampVolume = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

const RemoteLabel = ({ children }: { children: ReactNode }) => (
    <span className="font-sans text-caption font-medium text-text-base-tertiary">{children}</span>
);

const PadArrow = ({ direction, active }: { direction: RemoteSwipeDirection; active: boolean }) => (
    <span
        aria-hidden="true"
        className={[
            'flex items-center justify-center text-icon-base-primary transition duration-300 motion-reduce:transition-none',
            active ? 'scale-125 opacity-100' : 'scale-100 opacity-24',
        ].join(' ')}
    >
        <ArrowIcon name={ARROW_NAME[direction]} size={direction === 'left' ? 20 : 32} color="currentColor" />
    </span>
);

const RemotePad = ({
    touchpadHint = 'Swipe to navigate, tap to select',
    isPlaying,
    volume,
    muted,
    seekStep = 10,
    volumeStep = 10,
    onSwipe,
    onSelect,
    onBack,
    onHome,
    onPlayPause,
    onSeek,
    onVolumeChange,
    onMuteChange,
}: RemotePadProps) => {
    const [feedback, setFeedback] = useState<PadFeedback>(null);
    const [seekToast, setSeekToast] = useState<number | null>(null);
    const level = clampVolume(volume);
    const shownLevel = muted ? 0 : level;

    const startRef = useRef<{ x: number; y: number } | null>(null);
    const feedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(
        () => () => {
            if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
            if (toastTimer.current) clearTimeout(toastTimer.current);
        },
        [],
    );

    const flash = (next: PadFeedback) => {
        setFeedback(next);
        if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
        feedbackTimer.current = setTimeout(() => setFeedback(null), FEEDBACK_MS);
    };

    const swipe = (direction: RemoteSwipeDirection) => {
        flash(direction);
        onSwipe?.(direction);
    };

    const select = () => {
        flash('ok');
        onSelect?.();
    };

    const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
        startRef.current = { x: event.clientX, y: event.clientY };
    };

    const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
        const start = startRef.current;
        startRef.current = null;
        if (!start) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_THRESHOLD) {
            select();
            return;
        }
        if (Math.abs(dx) > Math.abs(dy)) swipe(dx > 0 ? 'right' : 'left');
        else swipe(dy > 0 ? 'down' : 'up');
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        const direction = KEY_DIRECTION[event.key];
        if (direction) {
            event.preventDefault();
            swipe(direction);
        } else if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            select();
        }
    };

    const seek = (delta: number) => {
        setSeekToast(delta);
        if (toastTimer.current) clearTimeout(toastTimer.current);
        toastTimer.current = setTimeout(() => setSeekToast(null), TOAST_MS);
        onSeek?.(delta);
    };

    const changeVolume = (delta: number) => {
        onVolumeChange?.(clampVolume(level + delta));
        if (muted && delta > 0) onMuteChange?.(false);
    };

    const volumeIcon = shownLevel === 0 ? 'volume_off' : shownLevel < 50 ? 'volume_mid' : 'volume_max';

    return (
        <Section spacingTop={4} spacingBottom={6} sidePadding="Default" gap="Wide">
            <div
                role="button"
                tabIndex={0}
                aria-label={touchpadHint}
                className="flex aspect-square w-full touch-none select-none flex-col gap-2 overflow-hidden rounded-lg bg-surface-base-plate p-6 font-sans tap-highlight-transparent outline-none focus-visible:outline-2 focus-visible:outline-border-inverse-primary active:bg-surface-base-elevated"
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={() => {
                    startRef.current = null;
                }}
                onKeyDown={handleKeyDown}
            >
                <div className="flex flex-1 items-start justify-center">
                    <PadArrow direction="up" active={feedback === 'up'} />
                </div>
                <div className="flex flex-1 items-center justify-between gap-4">
                    <PadArrow direction="left" active={feedback === 'left'} />
                    <span
                        aria-hidden="true"
                        className={[
                            'flex size-20 items-center justify-center rounded-full border font-bold transition duration-200 motion-reduce:transition-none',
                            feedback === 'ok'
                                ? 'scale-110 border-border-brand-primary bg-surface-brand-transparent text-subtitle text-text-base-primary'
                                : 'scale-100 border-border-overlay-medium text-body-l text-text-base-tertiary',
                        ].join(' ')}
                    >
                        OK
                    </span>
                    <PadArrow direction="right" active={feedback === 'right'} />
                </div>
                <div className="flex flex-1 items-end justify-center">
                    <PadArrow direction="down" active={feedback === 'down'} />
                </div>
                <span className="text-center text-caption text-text-base-tertiary">{touchpadHint}</span>
                <span className="sr-only" aria-live="polite">
                    {feedback === 'ok' ? 'OK' : feedback ?? ''}
                </span>
            </div>

            <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col items-center gap-2">
                    <Button
                        style="secondaryOverlay"
                        size={56}
                        iconMode="onlyIcon"
                        rounding="pill"
                        assetSize="medium"
                        icon={<ArrowIcon name="left_straight" size={20} color="currentColor" />}
                        ariaLabel="Back"
                        onClick={onBack}
                    />
                    <RemoteLabel>Back</RemoteLabel>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <Button
                        style="secondaryOverlay"
                        size={56}
                        iconMode="onlyIcon"
                        rounding="pill"
                        assetSize="medium"
                        icon={<DefaultIcon name="home" size={20} color="currentColor" />}
                        ariaLabel="Home"
                        onClick={onHome}
                    />
                    <RemoteLabel>Home</RemoteLabel>
                </div>
            </div>

            <div className="flex flex-col items-center gap-3">
                <span
                    aria-live="polite"
                    className={[
                        'pointer-events-none rounded-full bg-surface-base-elevated px-3 py-1 font-sans text-callout font-medium text-text-base-primary transition duration-200 motion-reduce:transition-none',
                        seekToast === null ? 'opacity-0' : 'opacity-100',
                    ].join(' ')}
                >
                    {seekToast === null ? '0 s' : `${seekToast > 0 ? '+' : '−'}${Math.abs(seekToast)} s`}
                </span>
                <div className="flex items-center justify-center gap-8">
                    <Button
                        style="secondaryOverlay"
                        size={56}
                        iconMode="onlyIcon"
                        rounding="pill"
                        assetSize="medium"
                        icon={<PlayerIcon name="backward" size={32} />}
                        ariaLabel={`Back ${seekStep} seconds`}
                        onClick={() => seek(-seekStep)}
                    />
                    <Button
                        style="primary"
                        size={64}
                        iconMode="onlyIcon"
                        rounding="pill"
                        assetSize="large"
                        icon={<PlayerIcon name={isPlaying ? 'pause' : 'play'} size={32} />}
                        ariaLabel={isPlaying ? 'Pause' : 'Play'}
                        ariaPressed={isPlaying}
                        onClick={() => onPlayPause?.(!isPlaying)}
                    />
                    <Button
                        style="secondaryOverlay"
                        size={56}
                        iconMode="onlyIcon"
                        rounding="pill"
                        assetSize="medium"
                        icon={<PlayerIcon name="forward" size={32} />}
                        ariaLabel={`Forward ${seekStep} seconds`}
                        onClick={() => seek(seekStep)}
                    />
                </div>
            </div>

            <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4">
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        rounding="pill"
                        label="−"
                        ariaLabel="Volume down"
                        disabled={level === 0}
                        onClick={() => changeVolume(-volumeStep)}
                    />
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        iconMode="onlyIcon"
                        rounding="pill"
                        assetSize="small"
                        icon={<PlayerSecondaryIcon name={volumeIcon} size={20} />}
                        ariaLabel={muted ? 'Unmute' : 'Mute'}
                        ariaPressed={muted}
                        onClick={() => onMuteChange?.(!muted)}
                    />
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        rounding="pill"
                        label="+"
                        ariaLabel="Volume up"
                        disabled={level === 100 && !muted}
                        onClick={() => changeVolume(volumeStep)}
                    />
                </div>
                <div
                    role="meter"
                    aria-label="Volume"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={shownLevel}
                    className="flex items-center gap-1"
                >
                    {LEVEL_SEGMENTS.map((step) => (
                        <span
                            key={step}
                            className={[
                                'h-1 flex-1 rounded-full transition-colors duration-200 motion-reduce:transition-none',
                                shownLevel >= step ? 'bg-surface-brand-primary' : 'bg-surface-base-elevated',
                            ].join(' ')}
                        />
                    ))}
                </div>
                <div className="flex justify-between">
                    <RemoteLabel>Volume</RemoteLabel>
                    <RemoteLabel>{muted ? 'Muted' : `${level}%`}</RemoteLabel>
                </div>
            </div>
        </Section>
    );
};

/**
 * ## Page: TV remote
 *
 * On-phone remote for the connected TV: touchpad, Back/Home, play/pause with ±10 s seek, volume with mute.
 */
export default function TvRemoteScreen() {
    const [playing, setPlaying] = useState(true);
    const [volume, setVolume] = useState(40);
    const [muted, setMuted] = useState(false);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    surface="opaque"
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Living room TV"
                />
            </Sticky>
            <RemotePad
                touchpadHint="Swipe to navigate, tap to select"
                isPlaying={playing}
                volume={volume}
                muted={muted}
                seekStep={10}
                volumeStep={10}
                onPlayPause={setPlaying}
                onVolumeChange={setVolume}
                onMuteChange={setMuted}
            />
        </>
    );
}

export { TvRemoteScreen };
