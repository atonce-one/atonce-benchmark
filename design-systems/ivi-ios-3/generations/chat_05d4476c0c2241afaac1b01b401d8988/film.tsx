import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { PosterApp } from '@ds/components/PosterApp';
import { Button } from '@ds/components/Button';
import { GradeIcon } from '@ds/components/GradeIcon';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CastAndCrew } from '@ds/components/CastAndCrew';
import { UserReview } from '@ds/components/UserReview';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateRatingHistogram } from './components/CandidateRatingHistogram';
import { CandidateStarRating } from './components/CandidateStarRating';

/**
 * ## Page: Film
 *
 * Film page of the diary: backdrop, poster with title, year and director, quick actions,
 * rating distribution, cast and popular reviews.
 */
export default function FilmScreen() {
    const [liked, setLiked] = useState(false);
    const [watchlist, setWatchlist] = useState(false);

    return (
        <>
            <Sticky side="top" disableBodyPadding>
                <Navbar
                    surface="transparent"
                    showStatusBar
                    showBackButton
                    showTitle={false}
                    onBackClick={() => window.history.back()}
                />
            </Sticky>

            <Section spacingTop={0} spacingBottom={0} sidePadding="None" gap="None">
                <img
                    className="block aspect-video w-full object-cover object-top opacity-50"
                    src="/api/v0/assets/by-global-id/gid_asset_bf67a249c2244930b454266537f49253/content"
                    alt="Кадр из фильма «Паразиты»"
                />
            </Section>

            <Section spacingTop={0} spacingBottom={6} gap="Medium">
                <div className="-mt-16 flex items-end gap-4">
                    <PosterApp
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_bf67a249c2244930b454266537f49253/content"
                        alt="Постер фильма «Паразиты»"
                        width={112}
                        showAgeBadge
                        ageBadgeValue="18+"
                    />
                    <div className="flex min-w-0 flex-1 flex-col gap-1 font-sans">
                        <span className="text-title-s font-bold text-text-base-primary">Паразиты</span>
                        <span className="text-callout font-regular text-text-base-secondary">2019 · 2 ч 12 мин</span>
                        <span className="text-callout font-regular text-text-base-secondary">Режиссёр: Пон Джун-хо</span>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="min-w-0 flex-1">
                        <Button style="primary" size={48} label="Записать" fullWidth onClick={() => {}} />
                    </div>
                    <div className="shrink-0">
                        <Button
                            style="secondaryOverlay"
                            size={48}
                            label={watchlist ? 'В списке' : 'Хочу посмотреть'}
                            ariaPressed={watchlist}
                            onClick={() => setWatchlist(!watchlist)}
                        />
                    </div>
                    <div className="shrink-0">
                        <Button
                            style="secondaryOverlay"
                            size={48}
                            iconMode="onlyIcon"
                            icon={<GradeIcon name={liked ? 'heart_solid' : 'heart'} size={20} />}
                            ariaLabel="Нравится"
                            ariaPressed={liked}
                            onClick={() => setLiked(!liked)}
                        />
                    </div>
                </div>
            </Section>

            <CandidateRatingHistogram
                title="Оценки"
                distribution={[3, 4, 6, 10, 18, 32, 61, 94, 120, 88]}
                average={4.3}
                totalLabel={'48\u00a0215 оценок'}
                spacingBottom={4}
            />

            <Section spacingTop={0} spacingBottom={6}>
                <CandidateStarRating value={4.5} size={16} showValue />
            </Section>

            <CastAndCrew
                layout="detail"
                header="В ролях"
                people={[
                    { name: 'Сон', surname: 'Кан-хо', quantity: 'Ки-тхэк', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Ли', surname: 'Сон-гюн', quantity: 'Пак Дон-ик', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Чо', surname: 'Ё-джон', quantity: 'Пак Ён-гё', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Чхве', surname: 'У-сик', quantity: 'Ки-у', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Пак', surname: 'Со-дам', quantity: 'Ки-джон', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Чан', surname: 'Хе-джин', quantity: 'Чхун-сук', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                ]}
            />

            <Section spacingTop={6} spacingBottom={8} gap="Small">
                <BlockHeader header="Популярные рецензии" size="section" arrowMode="outsideTitle" />
                <div className="flex flex-col gap-3">
                    <UserReview
                        type="comment"
                        authorName="Мария Лебедева"
                        avatarUrl="/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content"
                        hasScore
                        score="5,0"
                        hasDate
                        date="2024-03-12"
                        text="Пон Джун-хо строит дом как метафору общества: лестницы ведут только вниз, а запах бедности не отмыть. Смешно до самой середины — и страшно после неё."
                    />
                    <UserReview
                        type="comment"
                        authorName="Артём Кравцов"
                        avatarUrl="/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content"
                        hasScore
                        score="4,5"
                        hasDate
                        date="2024-02-04"
                        text="Безупречный монтаж и камера, которая всё время знает, где проходит граница между этажами. Пересматривал трижды и каждый раз находил новые детали."
                    />
                    <UserReview
                        type="comment"
                        authorName="Ольга Миронова"
                        avatarUrl="/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content"
                        hasScore
                        score="4,0"
                        hasDate
                        date="2023-11-20"
                        text="Жанр меняется на ходу: семейная комедия, триллер, трагедия. Финал с камнем не отпускает ещё долго после титров."
                    />
                </div>
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { FilmScreen };
