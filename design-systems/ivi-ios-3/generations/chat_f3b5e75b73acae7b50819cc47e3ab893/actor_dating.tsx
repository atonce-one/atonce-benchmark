import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Avatar } from '@ds/components/Avatar';
import { SimpleTile } from '@ds/components/SimpleTile';
import { TextBadge } from '@ds/components/TextBadge';
import { BlockHeader } from '@ds/components/BlockHeader';
import { GradeIcon } from '@ds/components/GradeIcon';
import { CandidateSwipeProfileDeck } from './components/CandidateSwipeProfileDeck';

const actors = [
    {
        id: 'cecilia-cheung',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b15ba9a67bfd4f838a187b578d6fe94b/content',
        name: 'Сесилия Чун',
        age: 45,
        role: 'Романтическая героиня',
        films: ['Король комедии', 'Обещание'],
        likesBack: true,
        tags: ['Комедия', 'Легенды'],
    },
    {
        id: 'willem-dafoe',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_387895a9008e493a968c67f0d5b22a85/content',
        name: 'Уиллем Дефо',
        age: 70,
        role: 'Харизматичный антагонист',
        films: ['Бедные-несчастные', 'Маяк'],
        tags: ['Злодеи', 'Драма', 'Легенды'],
    },
    {
        id: 'zoey-deutch',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_a24c45203dfc45e2a687aa8a2ffc9937/content',
        name: 'Зои Дойч',
        age: 31,
        role: 'Драматическая актриса',
        films: ['Прежде чем я упаду', 'Зомбилэнд: Контрольный выстрел'],
        likesBack: true,
        tags: ['Драма', 'Комедия'],
    },
    {
        id: 'rhenzy-feliz',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_0f703d96b8ad4203ad2970e0f01296cf/content',
        name: 'Ренци Фелиз',
        age: 28,
        role: 'Молодой комедийный герой',
        films: ['Пингвин', 'Беглецы'],
        tags: ['Комедия', 'Злодеи'],
    },
    {
        id: 'song-kang-ho',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_aa4b704a6804453a91abd93944269034/content',
        name: 'Сон Кан Хо',
        age: 58,
        role: 'Обаятельный характерный актёр',
        films: ['Паразиты', 'Воспоминания об убийстве'],
        likesBack: true,
        tags: ['Драма', 'Легенды'],
    },
];

const filters = ['Все', 'Комедия', 'Драма', 'Злодеи', 'Легенды'];

function ActorDatingScreen() {
    const [activeFilter, setActiveFilter] = useState(0);
    const [matches, setMatches] = useState(0);

    const filterLabel = filters[activeFilter];
    const deckProfiles = activeFilter === 0 ? actors : actors.filter((actor) => actor.tags.includes(filterLabel));
    const mutual = actors.filter((actor) => actor.likesBack);

    const handleLike = (profile: { id?: string }) => {
        const actor = actors.find((item) => item.id === profile.id);
        if (actor?.likesBack) setMatches((count) => count + 1);
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showTitle showBackButton={false} title="Кастинг сердец" />
            </Sticky>

            <Section spacingTop={4} sidePadding="None" gap="Small">
                <BlockHeader header="Сейчас онлайн" className="px-4" />
                <div className="scrollbar-none flex gap-4 overflow-x-auto px-4 *:shrink-0" role="list" aria-label="Сейчас онлайн">
                    {actors.map((actor) => (
                        <div key={actor.id} role="listitem" className="flex w-18 flex-col items-center gap-2">
                            <div className="rounded-full bg-button-promo-gradient p-0.5">
                                <div className="rounded-full bg-surface-base-page p-0.5">
                                    <Avatar size="cloven" imageSrc={actor.imageSrc} alt={actor.name} />
                                </div>
                            </div>
                            <span className="w-full truncate text-center text-caption text-text-base-primary">
                                {actor.name.split(' ')[0]}
                            </span>
                        </div>
                    ))}
                </div>
            </Section>

            <Section spacingTop={4} sidePadding="None" gap="None">
                <div className="scrollbar-none flex gap-2 overflow-x-auto px-4 *:shrink-0" role="group" aria-label="Фильтры анкет">
                    {filters.map((label, index) => (
                        <SimpleTile
                            key={label}
                            label={label}
                            showIcon={false}
                            status={index === activeFilter ? 'selected' : 'idle'}
                            className={index === activeFilter ? 'bg-button-promo-gradient' : undefined}
                            onClick={() => setActiveFilter(index)}
                        />
                    ))}
                </div>
            </Section>

            <Section spacingTop={4}>
                <div className="flex items-center gap-3 rounded-2xl bg-button-promo-gradient px-4 py-3" role="status">
                    <GradeIcon name="heart_solid" size={20} className="text-text-base-primary" />
                    <span className="flex-1 text-body font-medium text-text-base-primary">Мэтчей сегодня</span>
                    <TextBadge variant="hanoi" size="medium" label={String(matches)} />
                </div>
            </Section>

            <CandidateSwipeProfileDeck
                key={filterLabel}
                profiles={deckProfiles}
                emptyText="Анкеты закончились — загляните позже или начните заново."
                resetLabel="Начать заново"
                matchTitle="Это мэтч!"
                onLike={handleLike}
                onSuperLike={handleLike}
                spacingTop={4}
                spacingBottom={0}
            />

            <Section spacingTop={4} spacingBottom={8} sidePadding="None" gap="Small">
                <BlockHeader header="Вы понравились" subheader="Эти актёры уже ответили взаимностью" className="px-4" />
                <div className="scrollbar-none flex gap-3 overflow-x-auto px-4 *:shrink-0" role="list" aria-label="Вы понравились">
                    {mutual.map((actor) => (
                        <div key={actor.id} role="listitem" className="flex w-32 flex-col gap-2">
                            <div className="relative overflow-hidden rounded-2xl">
                                <img src={actor.imageSrc} alt={actor.name} className="aspect-[3/4] w-full object-cover" />
                                <TextBadge variant="hanoi" size="small" label="Взаимно" className="absolute top-2 left-2" />
                            </div>
                            <span className="truncate text-body font-medium text-text-base-primary">{actor.name}</span>
                        </div>
                    ))}
                </div>
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={3} showGradient />
            </Sticky>
        </>
    );
}

export default ActorDatingScreen;
export { ActorDatingScreen };
