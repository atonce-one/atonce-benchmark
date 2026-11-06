import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { ActorHeader } from '@ds/components/ActorHeader';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { PosterApp } from '@ds/components/PosterApp';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateRatingHistogram } from './components/CandidateRatingHistogram';
import { CandidateActivityCard } from './components/CandidateActivityCard';

/**
 * ## Page: Profile
 *
 * Профиль пользователя кинодневника: шапка с аватаром, статистика, любимые фильмы,
 * распределение оценок и недавняя активность. Хром закреплён через Sticky.
 */
function ProfileScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showTitle
                    title="Профиль"
                    showExtraButton
                    extraButtonText="Настройки"
                />
            </Sticky>

            <ActorHeader
                name="Алина Морозова"
                role="@alina_kino"
                imageSrc="/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content"
                spacingTop={4}
                spacingBottom={0}
            />

            <Section spacingTop={4} spacingBottom={0}>
                <Button label="Подписаться" style="primary" size={48} fullWidth />
            </Section>

            <Section spacingTop={6} spacingBottom={2}>
                <div className="grid grid-cols-3 gap-2">
                    <div className="flex flex-col items-center gap-1">
                        <span className="text-title-m font-bold text-text-base-primary">128</span>
                        <span className="text-footnote font-regular text-text-base-tertiary">Фильмов в&nbsp;2026</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <span className="text-title-m font-bold text-text-base-primary">14</span>
                        <span className="text-footnote font-regular text-text-base-tertiary">Списков</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <span className="text-title-m font-bold text-text-base-primary">1&nbsp;248</span>
                        <span className="text-footnote font-regular text-text-base-tertiary">Подписчиков</span>
                    </div>
                </div>
            </Section>

            <Section spacingTop={6} spacingBottom={6} gap="Small">
                <BlockHeader header="Любимые фильмы" size="section" />
                <div className="grid grid-cols-4 gap-2">
                    <PosterApp imageSrc="/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content" alt="Паразиты" width={78} />
                    <PosterApp imageSrc="/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content" alt="Оппенгеймер" width={78} />
                    <PosterApp imageSrc="/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content" alt="Бедные-несчастные" width={78} />
                    <PosterApp imageSrc="/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content" alt="Барби" width={78} />
                </div>
            </Section>

            <CandidateRatingHistogram
                title="Оценки"
                distribution={[0, 1, 2, 4, 6, 11, 18, 27, 15, 9]}
                average={3.8}
                totalLabel="93 оценки"
            />

            <Section spacingTop={0} spacingBottom={2}>
                <BlockHeader header="Недавняя активность" size="section" arrowMode="outsideTitle" />
            </Section>

            <CandidateActivityCard
                authorName="Алина Морозова"
                avatarSrc="/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content"
                action="reviewed"
                actionText="написала рецензию"
                timeAgo="2 ч назад"
                filmTitle="Сёгун"
                filmYear="2024"
                posterSrc="/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content"
                rating={4.5}
                liked
                reviewExcerpt="Неторопливая, но затягивающая история о власти и долге. Каждая серия — как отдельный фильм, а финал сезона хочется пересмотреть ещё раз."
                likesCount={36}
            />
            <CandidateActivityCard
                authorName="Алина Морозова"
                avatarSrc="/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content"
                action="rated"
                actionText="оценила"
                timeAgo="вчера"
                filmTitle="Паразиты"
                filmYear="2019"
                posterSrc="/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content"
                posterPosition="left"
                rating={5}
                liked
            />
            <CandidateActivityCard
                authorName="Алина Морозова"
                avatarSrc="/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content"
                action="watched"
                actionText="посмотрела"
                timeAgo="3 дня назад"
                filmTitle="Во все тяжкие"
                filmYear="2008"
                posterSrc="/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content"
                rating={4}
                liked={false}
                rewatch
                spacingBottom={8}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={4} />
            </Sticky>
        </>
    );
}

export { ProfileScreen };
