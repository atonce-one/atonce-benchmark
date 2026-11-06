import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { CandidateReviewThread } from './components/CandidateReviewThread';

type Vote = 'like' | 'dislike' | null;

type Review = {
    id: string;
    author: string;
    date: string;
    rating: number;
    text: string;
    score: number;
    vote: Vote;
    actorReply?: { name: string; role: string; avatarUrl?: string; text: string; date?: string };
};

const REVIEWS: Review[] = [
    {
        id: 'r1',
        author: 'Марина К.',
        date: '12 марта 2024',
        rating: 9,
        text: 'Смотрела на большом экране и ни разу не пожалела. Пустыня, звук, масштаб — всё работает на историю. Особенно запомнился Гурни Халлек: каждая его сцена держит в напряжении.',
        score: 214,
        vote: null,
        actorReply: {
            name: 'Джош Бролин',
            role: 'Гурни Халлек',
            avatarUrl: '/api/v0/assets/by-global-id/gid_asset_1dea7d7e307e4a5f9d90e2b6ab6335ff/content',
            text: 'Спасибо, Марина! Мы снимали эти сцены в Иордании при сорокаградусной жаре, и такие отзывы — лучшая награда для всей группы. Гурни для меня — человек долга, который поёт, когда страшно. Рад, что это чувствуется с экрана.',
            date: '14 марта 2024',
        },
    },
    {
        id: 'r2',
        author: 'Алексей П.',
        date: '10 марта 2024',
        rating: 5,
        text: 'Визуально безупречно, но вторая половина показалась затянутой. Леди Джессика стала слишком загадочной — хотелось понять её мотивы яснее.',
        score: 37,
        vote: null,
        actorReply: {
            name: 'Ребекка Фергюсон',
            role: 'Леди Джессика',
            avatarUrl: '/api/v0/assets/by-global-id/gid_asset_4193031c9f5d4784965eb39f7d351b76/content',
            text: 'Алексей, спасибо за честность! Джессика в этой части сама не до конца понимает, кем становится: она мать, жрица и заложница пророчества одновременно. Мы с Дени намеренно оставили недосказанность — ответы будут дальше.',
            date: '11 марта 2024',
        },
    },
    {
        id: 'r3',
        author: 'Ольга С.',
        date: '8 марта 2024',
        rating: 8,
        text: 'Атмосферно и красиво, музыка Циммера — отдельное удовольствие. Пересмотрю дома ещё раз.',
        score: 56,
        vote: 'like',
    },
];

const FILTERS = ['Все', 'С ответом актёра', 'Положительные', 'Отрицательные'];

function FilmReviews() {
    const [filter, setFilter] = useState(0);
    const [votes, setVotes] = useState<Record<string, Vote>>({});

    const reviews = REVIEWS.map((review) => {
        const vote = review.id in votes ? votes[review.id] : review.vote;
        const base = review.score - (review.vote === 'like' ? 1 : 0) + (review.vote === 'dislike' ? 1 : 0);
        const score = base + (vote === 'like' ? 1 : 0) - (vote === 'dislike' ? 1 : 0);
        return { ...review, vote, score };
    }).filter((review) => {
        if (filter === 1) return !!review.actorReply;
        if (filter === 2) return review.rating >= 7;
        if (filter === 3) return review.rating < 7;
        return true;
    });

    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Отзывы"
                    showExtraButton
                    extraButtonIcon="sort"
                />
            </Sticky>

            <CategoryTabs
                variant="subscription"
                spacingTop={2}
                items={FILTERS.map((label, index) => ({
                    label,
                    showIcon: false,
                    status: index === filter ? 'selected' : 'idle',
                }))}
                onItemClick={setFilter}
            />

            <CandidateReviewThread
                key={filter}
                title="Дюна: Часть вторая"
                count={reviews.length}
                reviews={reviews}
                onVoteChange={(id, vote) => setVotes((prev) => ({ ...prev, [id]: vote }))}
            />
        </>
    );
}

export default FilmReviews;
export { FilmReviews };
