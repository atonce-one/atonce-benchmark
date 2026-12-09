import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowIcon } from './ArrowIcon';
import { Button } from './Button';
import { PlayerSecondaryIcon } from './PlayerSecondaryIcon';
import { TextBadge } from './TextBadge';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type VolumeState = 'off' | 'min' | 'mid' | 'max';
type PlayerVariant = 'default' | 'series' | 'feed';

type PlayerProps = {
    playing?: boolean;
    onPlayingChange?: (playing: boolean) => void;
    onProgressChange?: (progress: number) => void;
    pauseOffscreen?: boolean;
    children?: ReactNode;
    variant?: PlayerVariant;
    videoSrc?: ImagePath;
    posterSrc?: ImagePath;
    progress?: Range<0, 100>;
    volume?: VolumeState;
    showBackButton?: boolean;
    showVolumeButton?: boolean;
    showBadge?: boolean;
    showProgress?: boolean;
    autoPlay?: boolean;
    loop?: boolean;
    className?: Text;
    onBack?: () => void;
    onVolumeClick?: () => void;
};

const volumeIconMap: Record<VolumeState, 'volume_off' | 'volume_min' | 'volume_mid' | 'volume_max'> = {
    off: 'volume_off',
    min: 'volume_min',
    mid: 'volume_mid',
    max: 'volume_max',
};

const FRAME_CLASS: Record<PlayerVariant, string> = {
    default: 'aspect-375/212 rounded-player',
    series: 'aspect-392/220 rounded-md',
    feed: 'aspect-392/627 rounded-lg',
};

const RADIUS_CLASS: Record<PlayerVariant, string> = {
    default: 'rounded-player',
    series: 'rounded-md',
    feed: 'rounded-lg',
};

const BACK_CLASS: Record<PlayerVariant, string> = {
    default: 'top-4 left-4 size-8',
    series: 'top-0.5 left-0.5 size-12',
    feed: 'top-4 left-4 size-8',
};

const VOLUME_CLASS: Record<PlayerVariant, string> = {
    default: 'right-5 bottom-5 z-2 size-5',
    series: 'right-5 bottom-5 z-2 size-5',
    feed: 'top-4 right-4 z-4 size-12',
};

const PROGRESS_CLASS: Record<PlayerVariant, string> = {
    default: 'bottom-0 left-0 w-full',
    series: 'bottom-0 left-0 w-full progress-native-track-light',
    feed: 'bottom-4 left-4 w-player-feed-progress',
};

/**
 * Section only, always full width. A 16:9 video frame with back, volume, a badge and progress over the picture; never a small control.
 * Only as this full-width section. Do not nest it in a card, and do not confuse it with a play button.
 * Copy one of these:
 * - Trailer · full chrome — <Player videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg" progress={35} volume="min" />.
 * - Series · plain back arrow — <Player variant="series" videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" progress={30} showBadge={false} showVolumeButton={false} />.
 * - Feed — <Player variant="feed" videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" showBadge={false} showBackButton={false} progress={35} />.
 * - No badge or volume — <Player videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg" progress={50} showBadge={false} showVolumeButton={false} />.
 * - No progress or back — <Player videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg" showProgress={false} showBackButton={false} volume="off" />.
 * - Without artwork — <Player videoSrc="" progress={80} volume="max" />.
 * @labels ivi, section
 */
const Player = ({
    variant = 'default',
    playing,
    onPlayingChange,
    onProgressChange,
    pauseOffscreen,
    children,
    videoSrc = '/asset-manager/ivi/ios/files/video/trailer.mp4',
    posterSrc,
    progress = 50,
    volume = 'min',
    showBackButton = true,
    showVolumeButton = true,
    showBadge = true,
    showProgress = true,
    autoPlay = true,
    loop = true,
    className = '',
    onBack,
    onVolumeClick,
}: PlayerProps) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(!(pauseOffscreen ?? variant === 'feed'));
    const [pageVisible, setPageVisible] = useState(true);
    const [localPlaying, setLocalPlaying] = useState(autoPlay);
    const [mediaProgress, setMediaProgress] = useState<number | null>(null);
    const [isMuted, setIsMuted] = useState(true);
    const [failed, setFailed] = useState(false);
    const shouldPauseOffscreen = pauseOffscreen ?? variant === 'feed';
    const wantsPlayback = playing ?? localPlaying;

    useEffect(() => {
        setMediaProgress(null);
        setFailed(false);
    }, [videoSrc, posterSrc]);
    useEffect(() => {
        if (!shouldPauseOffscreen) {
            setVisible(true);
            return;
        }
        const node = containerRef.current;
        if (!node || typeof IntersectionObserver === 'undefined') {
            setVisible(true);
            return;
        }
        const observer = new IntersectionObserver(
            (entries) => setVisible(entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.5)),
            { threshold: [0, 0.5] },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [shouldPauseOffscreen]);
    useEffect(() => {
        const update = () => setPageVisible(document.visibilityState !== 'hidden');
        update();
        document.addEventListener('visibilitychange', update);
        return () => document.removeEventListener('visibilitychange', update);
    }, []);
    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        if (wantsPlayback && visible && pageVisible && !failed) {
            const attempt = video.play();
            if (attempt)
                attempt.catch(() => {
                    if (playing === undefined) setLocalPlaying(false);
                    onPlayingChange?.(false);
                });
        } else video.pause();
    }, [wantsPlayback, visible, pageVisible, videoSrc, failed]);

    const progressValue = mediaProgress ?? progress;
    const progressPercent = Number.isFinite(progressValue) ? Math.min(100, Math.max(0, progressValue)) : 0;
    const volumeName: VolumeState = isMuted ? 'off' : volume === 'off' ? 'min' : volume;
    const updateProgress = () => {
        const video = videoRef.current;
        if (video && Number.isFinite(video.duration) && video.duration > 0) {
            const value = (video.currentTime / video.duration) * 100;
            setMediaProgress(value);
            onProgressChange?.(value);
        }
    };
    const mediaClass = `size-full object-cover ${RADIUS_CLASS[variant]}`;

    return (
        <div ref={containerRef} className={`relative w-full overflow-hidden bg-surface-base-page ${FRAME_CLASS[variant]} ${className}`}>
            <div className={`absolute inset-0 overflow-hidden ${RADIUS_CLASS[variant]}`}>
                {videoSrc && !failed ? (
                    <video
                        ref={videoRef}
                        preload={shouldPauseOffscreen ? 'none' : 'metadata'}
                        onTimeUpdate={updateProgress}
                        onPlay={() => onPlayingChange?.(true)}
                        onPause={() => {
                            if (visible && pageVisible) onPlayingChange?.(false);
                        }}
                        onError={() => {
                            setFailed(true);
                            onPlayingChange?.(false);
                        }}
                        className={mediaClass}
                        src={videoSrc}
                        poster={posterSrc}
                        loop={loop}
                        muted={isMuted}
                        playsInline
                    />
                ) : posterSrc ? (
                    <img loading={variant === 'feed' ? 'lazy' : 'eager'} decoding="async" className={mediaClass} src={posterSrc} alt="" />
                ) : null}
            </div>

            {showBackButton && variant !== 'feed' && (
                <div className={`absolute z-2 flex items-center justify-center p-0 ${BACK_CLASS[variant]}`}>
                    {/* The 20px "left" asset is drawn pointing right; the 16px one points left. */}
                    {variant === 'series' ? (
                        <Button
                            style="tertiary"
                            size={48}
                            iconMode="onlyIcon"
                            paddingX="empty"
                            assetSize="medium"
                            ariaLabel="Назад"
                            onClick={onBack}
                            icon={<ArrowIcon name="left" size={20} className="-scale-x-100" />}
                        />
                    ) : (
                        <Button
                            style="playerBlur"
                            size={32}
                            iconMode="onlyIcon"
                            paddingX="empty"
                            assetSize="small"
                            ariaLabel="Назад"
                            onClick={onBack}
                            icon={<ArrowIcon name="left" size={16} />}
                        />
                    )}
                </div>
            )}

            {showVolumeButton && (
                <div className={`absolute flex items-center justify-center p-0 ${VOLUME_CLASS[variant]}`}>
                    <Button
                        style="playerBlur"
                        size={variant === 'feed' ? 48 : 24}
                        iconMode="onlyIcon"
                        paddingX="empty"
                        assetSize="medium"
                        ariaLabel={isMuted ? 'Включить звук' : 'Выключить звук'}
                        onClick={() => {
                            setIsMuted((value) => !value);
                            onVolumeClick?.();
                        }}
                        icon={<PlayerSecondaryIcon name={volumeIconMap[volumeName]} size={20} />}
                    />
                </div>
            )}

            {showBadge && (
                <div className="absolute bottom-3 left-3 z-2">
                    <TextBadge size="small" variant="osaka">
                        ТРЕЙЛЕР
                    </TextBadge>
                </div>
            )}

            {children}
            {showProgress && (
                <progress
                    className={`progress-native absolute z-2 h-0.5 ${PROGRESS_CLASS[variant]}`}
                    aria-label="Прогресс воспроизведения"
                    max={100}
                    value={progressPercent}
                />
            )}
        </div>
    );
};

export const playerMeta = {
    onPlayingChange: { hidden: true },
    onProgressChange: { hidden: true },
    children: { hidden: true },
    className: { hidden: true },
    onBack: { hidden: true },
    onVolumeClick: { hidden: true },
    showBackButton: { hidden: true },
    showVolumeButton: { hidden: true },
    showBadge: { hidden: true },
    showProgress: { hidden: true },
    pauseOffscreen: { hidden: true },
    playing: { hidden: true },
    posterSrc: { hideable: true, label: 'Poster' },
    videoSrc: { hideable: true, label: 'Video' },
    progress: { label: 'Progress, %' },
} satisfies PropMeta<PlayerProps>;

export const playerVariants = [
    {
        name: 'Trailer · full chrome',
        element: <Player videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg" progress={35} volume="min" />,
    },
    {
        name: 'Series · plain back arrow',
        element: (
            <Player
                variant="series"
                videoSrc=""
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                progress={30}
                showBadge={false}
                showVolumeButton={false}
            />
        ),
    },
    {
        name: 'Feed',
        element: (
            <Player
                variant="feed"
                videoSrc=""
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                showBadge={false}
                showBackButton={false}
                progress={35}
            />
        ),
    },
    {
        name: 'No badge or volume',
        element: <Player videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg" progress={50} showBadge={false} showVolumeButton={false} />,
    },
    {
        name: 'No progress or back',
        element: <Player videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg" showProgress={false} showBackButton={false} volume="off" />,
    },
    { name: 'Without artwork', element: <Player videoSrc="" progress={80} volume="max" /> },
] satisfies ComponentVariants;

const PreviewCase = ({ label, children }: { label: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="text-callout leading-normal font-medium text-text-base-tertiary">{label}</span>
        {children}
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-6 font-sans">
        <PreviewCase label="Series · plain back arrow">
            <Player
                variant="series"
                videoSrc=""
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                progress={30}
                showBadge={false}
                showVolumeButton={false}
            />
        </PreviewCase>
        <PreviewCase label="All controls · progress 35%">
            <Player videoSrc="" progress={35} volume="min" />
        </PreviewCase>
        <PreviewCase label="Volume max · progress 80%">
            <Player videoSrc="" progress={80} volume="max" />
        </PreviewCase>
        <PreviewCase label="No badge / no volume">
            <Player videoSrc="" progress={50} showBadge={false} showVolumeButton={false} />
        </PreviewCase>
        <PreviewCase label="No progress / no back">
            <Player videoSrc="" showProgress={false} showBackButton={false} volume="off" />
        </PreviewCase>
        <Player
            variant="feed"
            videoSrc=""
            posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
            showBadge={false}
            showBackButton={false}
            progress={35}
        />
    </div>
);

export { Player };
export { Preview as PlayerPreview };
