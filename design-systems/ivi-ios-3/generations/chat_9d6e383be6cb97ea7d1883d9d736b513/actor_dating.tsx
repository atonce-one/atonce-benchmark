import React, { useMemo, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Section } from '@ds/components/Section';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { Button } from '@ds/components/Button';
import { CandidateSwipeProfileDeck } from './components/CandidateSwipeProfileDeck';

const OWNER_IMAGE = '/api/v0/assets/by-global-id/gid_asset_29d0a1b624024326bf73e82e47721666/content';

type Profile = {
    id: string;
    name: string;
    age: number;
    role: string;
    knownFor: string[];
    matchPercent: number;
    imageSrc: string;
    likesBack?: boolean;
    group: 'drama' | 'comedy' | 'action';
};

const PROFILES: Profile[] = [
    {
        id: 'vera',
        name: 'Вера Лесная',
        age: 29,
        role: 'Драматическая актриса',
        knownFor: ['Северный ветер', 'Тихая гавань', 'Последний поезд'],
        matchPercent: 91,
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_ea9c590fbff24bddb26e714381ac1320/content',
        likesBack: true,
        group: 'drama',
    },
    {
        id: 'mark',
        name: 'Марк Орлов',
        age: 47,
        role: 'Характерный актёр',
        knownFor: ['Каменный город', 'Сыщик', 'Долгая ночь'],
        matchPercent: 76,
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d3304fcdb8d244f5891f3f4d8b841523/content',
        group: 'drama',
    },
    {
        id: 'alisa',
        name: 'Алиса Гром',
        age: 24,
        role: 'Комедийная актриса',
        knownFor: ['Соседи по счастью', 'Лето в кедах'],
        matchPercent: 84,
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_a24c45203dfc45e2a687aa8a2ffc9937/content',
        group: 'comedy',
    },
    {
        id: 'igor',
        name: 'Игорь Стужев',
        age: 61,
        role: 'Звезда боевиков',
        knownFor: ['Операция «Гроза»', 'Перевал', 'Шторм'],
        matchPercent: 68,
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_28676e6d91e8489fac5884b9947d26dc/content',
        likesBack: true,
        group: 'action',
    },
    {
        id: 'nina',
        name: 'Нина Вельская',
        age: 38,
        role: 'Актриса триллеров',
        knownFor: ['Зеркало', 'Без следа', 'Тень'],
        matchPercent: 88,
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b7edd3c208d1428aaf8837c9ed830163/content',
        group: 'drama',
    },
];

const FILTERS: { label: string; group: Profile['group'] | null }[] = [
    { label: 'Все', group: null },
    { label: 'Драма', group: 'drama' },
    { label: 'Комедия', group: 'comedy' },
    { label: 'Боевики', group: 'action' },
];

function ActorDatingScreen() {
    const [filter, setFilter] = useState(0);
    const [index, setIndex] = useState(0);
    const [liked, setLiked] = useState<Profile[]>([]);
    const [skipped, setSkipped] = useState(0);
    const [tab, setTab] = useState(1);

    const pool = useMemo(() => {
        const group = FILTERS[filter].group;
        return group ? PROFILES.filter((p) => p.group === group) : PROFILES;
    }, [filter]);

    const current = pool[index];
    const matches = liked.filter((p) => p.likesBack);
    const fans = PROFILES.filter((p) => p.likesBack && !liked.some((l) => l.id === p.id));

    const selectFilter = (next: number) => {
        setFilter(next);
        setIndex(0);
    };

    const like = () => {
        if (!current) return;
        if (!liked.some((p) => p.id === current.id)) setLiked([...liked, current]);
        setIndex(index + 1);
    };

    const skip = () => {
        if (!current) return;
        setSkipped(skipped + 1);
        setIndex(index + 1);
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showTitle
                    title="Знакомства"
                    account={{ title: 'Мой профиль', imageSrc: OWNER_IMAGE }}
                />
            </Sticky>

            <CategoryTabs
                spacingTop={2}
                spacingBottom={4}
                items={FILTERS.map((item, i) => ({
                    label: item.label,
                    status: i === filter ? 'selected' : 'idle',
                    showIcon: false,
                }))}
                onItemClick={selectFilter}
            />

            <CandidateSwipeProfileDeck
                ownerImageSrc={OWNER_IMAGE}
                profiles={pool}
                spacingBottom={4}
            />

            <Section spacingTop={0} spacingBottom={6} gap="Small">
                {current ? (
                    <>
                        <Cell
                            title={`${current.name}, ${current.age}`}
                            subtitle={`${current.role} · ${current.knownFor.join(', ')}`}
                            leftSideType="avatar"
                            iconSize={32}
                            leftSide={<Avatar imageSrc={current.imageSrc} letter={current.name.slice(0, 1)} alt={current.name} />}
                            meta={`Совпадение ${current.matchPercent} %`}
                            style="transparent"
                            actionType="empty"
                        />
                        <Button label="Нравится" style="primary" size={48} fullWidth onClick={like} />
                        <Button label="Пропустить" style="secondaryOverlay" size={48} fullWidth onClick={skip} />
                    </>
                ) : (
                    <>
                        <Cell
                            title="Анкеты закончились"
                            subtitle={`Вы лайкнули ${liked.length}, пропустили ${skipped}. Загляните позже или смените фильтр.`}
                            style="transparent"
                            actionType="empty"
                        />
                        <Button label="Начать заново" style="secondaryOverlay" size={48} fullWidth onClick={() => setIndex(0)} />
                    </>
                )}
            </Section>

            <CellGroup title={`Взаимные симпатии · ${matches.length}`} spacingTop={0} spacingBottom={6}>
                {matches.length === 0 ? (
                    <Cell
                        title="Пока нет мэтчей"
                        subtitle="Ставьте лайки — когда актёр ответит взаимностью, он появится здесь"
                        actionType="empty"
                    />
                ) : (
                    matches.map((p, i) => (
                        <Cell
                            key={p.id}
                            title={p.name}
                            subtitle="Это мэтч! Напишите первым"
                            leftSideType="avatar"
                            iconSize={32}
                            leftSide={<Avatar imageSrc={p.imageSrc} letter={p.name.slice(0, 1)} alt={p.name} />}
                            meta={`${p.matchPercent} %`}
                            hasDivider={i < matches.length - 1}
                        />
                    ))
                )}
            </CellGroup>

            <CellGroup title="Вас лайкнули" spacingTop={0} spacingBottom={8}>
                {fans.length === 0 ? (
                    <Cell title="Все симпатии уже взаимны" actionType="empty" />
                ) : (
                    fans.map((p, i) => (
                        <Cell
                            key={p.id}
                            title={p.name}
                            subtitle={p.role}
                            leftSideType="avatar"
                            iconSize={32}
                            leftSide={<Avatar imageSrc={p.imageSrc} letter={p.name.slice(0, 1)} alt={p.name} />}
                            meta={`${p.matchPercent} %`}
                            onAction={() => {
                                if (!liked.some((l) => l.id === p.id)) setLiked([...liked, p]);
                            }}
                            hasDivider={i < fans.length - 1}
                        />
                    ))
                )}
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={tab} onItemClick={setTab} showGradient />
            </Sticky>
        </>
    );
}

export default ActorDatingScreen;
export { ActorDatingScreen };
