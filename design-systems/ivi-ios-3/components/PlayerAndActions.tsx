import { useState } from 'react';
import { CardActions } from './CardActions';
import { OtherIcon } from './OtherIcon';
import { Player } from './Player';
import { Section } from './Section';
import { SlidePoints } from './SlidePoints';
import { StatusBar } from './StatusBar';
import { Sticky } from './Sticky';
import type { ComponentVariants, ImagePath, Multiline, PropMeta, Range, Text } from './types';

type PlayerAndActionsProps = {
    logoSrc?: ImagePath;
    title?: Text;
    subtitle?: Text;
    text?: Multiline;
    viewsText?: Text;
    playing?: boolean;
    onPlayingChange?: (playing: boolean) => void;
    pinned?: boolean;
    statusBarLayout?: 'default' | 'compact';
    videoSrc?: ImagePath;
    posterSrc?: ImagePath;
    progress?: Range<0, 100>;
    actions?: ('favorite' | 'download' | 'share')[];
    isFavorite?: boolean;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    variant?: 'default' | 'series' | 'feed';
    slides?: { posterSrc: ImagePath; videoSrc?: ImagePath }[];
    activeIndex?: number;
    onSlideChange?: (index: number) => void;
    showBackButton?: boolean;
    showVolumeButton?: boolean;
    showBadge?: boolean;
    autoPlay?: boolean;
    onBack?: () => void;
    onFavoriteClick?: () => void;
    onDownloadClick?: () => void;
    onShareClick?: () => void;
};

const FEED_INFO_LINE = 'truncate text-caption font-regular text-text-base-tertiary';

/**
 * Section only, always full width. Player plus status, slide dots and actions; not the video frame alone and not a shorts feed.
 * On a title page it includes the status bar and slide dots; in a feed it includes the side actions. Do not replace it with a bare Player or with ShortsFeed.
 * Copy one of these:
 * - Trailer · detail page — <PlayerAndActions pinned={false} videoSrc="" autoPlay={false} />.
 * - Series · slides — <PlayerAndActions pinned={false} variant="series" slides={[ {posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg'}, {posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg'}, {posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg'}, {posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg'}, ]} />.
 * - Series · no actions — <PlayerAndActions pinned={false} variant="series" videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg" actions={[]} />.
 * - Feed · with copy — <PlayerAndActions variant="feed" videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" subtitle="Сезон 1, серия 1" text="Больница с необычными пациентами" viewsText="4,4 млн просмотров" actions={['favorite', 'share']} autoPlay={false} />.
 * - Feed · logo — <PlayerAndActions variant="feed" videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" logoSrc="/asset-manager/ivi/ios/files/images/home/surgeon-logo.png" title="Хирург" subtitle="Сезон 1, серия 1" actions={['favorite', 'share']} autoPlay={false} />.
 * @labels ivi, section
 */
const PlayerAndActions = ({
    pinned = true,
    statusBarLayout = 'default',
    logoSrc,
    title = 'Видео',
    subtitle,
    text,
    viewsText,
    playing,
    onPlayingChange,
    videoSrc = '/asset-manager/ivi/ios/files/video/trailer.mp4',
    posterSrc = '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg',
    progress = 30,
    actions = ['favorite', 'download', 'share'],
    isFavorite = false,
    spacingTop = 0,
    spacingBottom = 0,
    variant = 'default',
    slides = [],
    activeIndex,
    onSlideChange,
    showBackButton = true,
    showVolumeButton,
    showBadge,
    autoPlay = true,
    onBack,
    onFavoriteClick,
    onDownloadClick,
    onShareClick,
}: PlayerAndActionsProps) => {
    const [localIndex, setLocalIndex] = useState(0);
    const [localPlaying, setLocalPlaying] = useState(autoPlay);
    const [localFavorite, setLocalFavorite] = useState(false);
    const requested = activeIndex ?? localIndex;
    const index = Number.isFinite(requested) ? Math.max(0, Math.min(slides.length - 1, Math.floor(requested))) : 0;
    const slide = slides[index];
    const isSeries = variant === 'series';
    const selectSlide = (next: number) => {
        if (activeIndex === undefined) setLocalIndex(next);
        onSlideChange?.(next);
    };

    if (variant === 'feed') {
        const isPlaying = playing ?? localPlaying;
        const changePlayback = (value: boolean) => {
            if (playing === undefined) setLocalPlaying(value);
            onPlayingChange?.(value);
        };
        return (
            <Section spacingTop={spacingTop} spacingBottom={spacingBottom} sidePadding="None" gap="None">
                <Player
                    variant="feed"
                    videoSrc={videoSrc}
                    posterSrc={posterSrc}
                    progress={progress}
                    showBackButton={false}
                    showBadge={false}
                    showVolumeButton
                    showProgress
                    autoPlay={autoPlay}
                    playing={isPlaying}
                    onPlayingChange={changePlayback}
                    pauseOffscreen
                >
                    <div className="pointer-events-none absolute inset-0 bg-player-feed-scrim" />
                    {logoSrc ? (
                        <img
                            className="absolute top-4 left-4 h-14 w-player-feed-logo object-contain object-left-top"
                            src={logoSrc}
                            alt={title}
                            loading="lazy"
                            decoding="async"
                        />
                    ) : (
                        <span className="absolute top-4 right-20 left-4 font-sans text-subtitle font-bold text-text-base-primary">{title}</span>
                    )}
                    <div className="absolute right-player-feed-info-right bottom-player-feed-info-bottom left-4 flex flex-col gap-1.5 font-sans">
                        {subtitle && <p className={FEED_INFO_LINE}>{subtitle}</p>}
                        {text && <p className={FEED_INFO_LINE}>{text}</p>}
                        {viewsText && (
                            <p className={`flex items-center gap-1 ${FEED_INFO_LINE}`}>
                                <OtherIcon name="lightning" size={12} color="currentColor" />
                                {viewsText}
                            </p>
                        )}
                    </div>
                    <div className="absolute right-4 bottom-player-feed-info-bottom">
                        <CardActions
                            layout="vertical"
                            actions={[...actions.filter((action) => action !== 'download'), 'play']}
                            playing={isPlaying}
                            isFavorite={onFavoriteClick ? isFavorite : localFavorite}
                            onFavoriteClick={onFavoriteClick ?? (() => setLocalFavorite((value) => !value))}
                            onShareClick={onShareClick}
                            onPlayClick={() => changePlayback(!isPlaying)}
                        />
                    </div>
                </Player>
            </Section>
        );
    }

    const media = (
        <Section spacingTop={spacingTop} spacingBottom={0} sidePadding="None" gap="None" background="Primary">
            <StatusBar layout={statusBarLayout} />
            {slides.length > 1 && (
                <div className="px-4 py-2">
                    <SlidePoints count={slides.length} activeIndex={index} onChange={selectSlide} />
                </div>
            )}
            <Player
                key={slide ? index : 'player'}
                variant={variant}
                videoSrc={slide ? slide.videoSrc || '' : videoSrc}
                posterSrc={slide?.posterSrc || posterSrc}
                progress={progress}
                showBackButton={showBackButton}
                showVolumeButton={showVolumeButton ?? !isSeries}
                showBadge={showBadge ?? !isSeries}
                showProgress
                autoPlay={autoPlay}
                loop
                onBack={onBack ?? (() => window.history.back())}
            />
        </Section>
    );

    return (
        <>
            {pinned ? (
                <Sticky side="top" zIndex={20} stackChildren={false}>
                    {media}
                </Sticky>
            ) : (
                <div data-statusbar-preview>{media}</div>
            )}
            <Section spacingTop={0} spacingBottom={spacingBottom} sidePadding="None" gap="None">
                {actions.length > 0 && (
                    <div className="flex justify-center px-4">
                        <CardActions
                            size={isSeries ? 'medium' : 'small'}
                            layout={isSeries ? 'docked' : 'default'}
                            actions={actions}
                            isFavorite={isFavorite}
                            onFavoriteClick={onFavoriteClick}
                            onDownloadClick={onDownloadClick}
                            onShareClick={onShareClick}
                        />
                    </div>
                )}
            </Section>
        </>
    );
};

export const playerAndActionsMeta = {
    onPlayingChange: { hidden: true },
    onSlideChange: { hidden: true },
    onBack: { hidden: true },
    onFavoriteClick: { hidden: true },
    onDownloadClick: { hidden: true },
    onShareClick: { hidden: true },
    showBackButton: { hidden: true },
    showVolumeButton: { hidden: true },
    showBadge: { hidden: true },
    playing: { hidden: true },
    logoSrc: { hideable: true, label: 'Logo' },
    subtitle: { hideable: true },
    text: { hideable: true },
    viewsText: { hideable: true, label: 'Views' },
    posterSrc: { hideable: true, label: 'Poster' },
    videoSrc: { hideable: true, label: 'Video' },
    slides: { label: 'Slides' },
    activeIndex: { label: 'Active slide' },
} satisfies PropMeta<PlayerAndActionsProps>;

export const playerAndActionsVariants = [
    { name: 'Trailer · detail page', element: <PlayerAndActions pinned={false} videoSrc="" autoPlay={false} /> },
    {
        name: 'Series · slides',
        element: (
            <PlayerAndActions
                pinned={false}
                variant="series"
                slides={[
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg' },
                ]}
            />
        ),
    },
    {
        name: 'Series · no actions',
        element: (
            <PlayerAndActions
                pinned={false}
                variant="series"
                videoSrc=""
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg"
                actions={[]}
            />
        ),
    },
    {
        name: 'Feed · with copy',
        element: (
            <PlayerAndActions
                variant="feed"
                videoSrc=""
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                subtitle="Сезон 1, серия 1"
                text="Больница с необычными пациентами"
                viewsText="4,4 млн просмотров"
                actions={['favorite', 'share']}
                autoPlay={false}
            />
        ),
    },
    {
        name: 'Feed · logo',
        element: (
            <PlayerAndActions
                variant="feed"
                videoSrc=""
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                logoSrc="/asset-manager/ivi/ios/files/images/home/surgeon-logo.png"
                title="Хирург"
                subtitle="Сезон 1, серия 1"
                actions={['favorite', 'share']}
                autoPlay={false}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => {
    const [favorite, setFavorite] = useState(false);
    return (
        <Section background="Primary" sidePadding="None" gap="Wide">
            <PlayerAndActions pinned={false} />
            <PlayerAndActions
                pinned={false}
                variant="series"
                isFavorite={favorite}
                onFavoriteClick={() => setFavorite(!favorite)}
                slides={[
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg' },
                ]}
            />
            <PlayerAndActions pinned={false} variant="series" videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg" actions={[]} />
            <PlayerAndActions
                variant="feed"
                videoSrc=""
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                subtitle="Сезон 1, серия 1"
                text="Больница с необычными пациентами"
                viewsText="4,4 млн просмотров"
                actions={['favorite', 'share']}
                autoPlay={false}
            />
            <PlayerAndActions variant="feed" videoSrc="" posterSrc="" title="Видео без обложки" actions={['favorite']} autoPlay={false} />
        </Section>
    );
};

export { PlayerAndActions };
export { Preview as PlayerAndActionsPreview };
