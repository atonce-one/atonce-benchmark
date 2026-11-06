import React, { useState } from 'react';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Troy title
 *
 * Карточка фильма «Троя: Война крови» — верх экрана: кадр, название, метаданные, кнопка «Смотреть».
 */
function TroyTitleScreen() {
    const [playing, setPlaying] = useState(false);
    const [favorite, setFavorite] = useState(false);
    return (
        <>
            <PlayerAndActions
                pinned={false}
                statusBarLayout="compact"
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_3e83754219cc4217a9cdfe3d3613d23a/content"
                autoPlay={false}
                playing={playing}
                onPlayingChange={setPlaying}
                showBackButton
                onBack={() => window.history.back()}
                isFavorite={favorite}
                onFavoriteClick={() => setFavorite(!favorite)}
            />
            <SeriesMetadataAndCta
                layout="detail"
                title="Троя: Война крови"
                rating=""
                meta={['2026', '18+', '2 ч 31 мин']}
                genres={['Исторический', 'Боевик', 'Драма']}
                description="Десять лет осады, и стены Трои горят. Ахилл идёт на Гектора, чтобы кровью смыть кровь — и боги не остановят его."
                ctaTitle="Смотреть"
                ctaSubtitle=""
                onPlay={() => setPlaying(true)}
            />
            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { TroyTitleScreen };
