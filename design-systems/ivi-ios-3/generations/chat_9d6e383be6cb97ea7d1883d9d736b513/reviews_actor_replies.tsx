import React, { useMemo, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { Section } from '@ds/components/Section';
import { TextArea } from '@ds/components/TextArea';
import { Sticky } from '@ds/components/Sticky';
import { CandidateReviewThread } from './components/CandidateReviewThread';

type Vote = 'like' | 'dislike' | null;

type Thread = {
    id: string;
    author: string;
    text: string;
    date: string;
    rating?: number;
    score: number;
    reply?: {
        actorName: string;
        characterName: string;
        avatarSrc: string;
        text: string;
        thanks: number;
    };
};

const INITIAL_THREADS: Thread[] = [
    {
        id: 't1',
        author: 'Анна Смирнова',
        text: 'Пересматривала третий раз и снова заметила новые детали. Сцена на мосту — почти без слов, одними глазами.',
        date: '12 марта 2024',
        rating: 9,
        score: 128,
        reply: {
            actorName: 'Юра Борисов',
            characterName: 'Игорь',
            avatarSrc: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content',
            text: 'Спасибо, что заметили! Сцену на мосту мы снимали ночью в один дубль: режиссёр попросил убрать весь текст и оставить только паузу. Было страшно, но, кажется, получилось честно. Очень приятно читать такие отзывы.',
            thanks: 34,
        },
    },
    {
        id: 't2',
        author: 'Михаил Орлов',
        text: 'Затянуто в середине, и герой местами непонятен. Финал не спасает.',
        date: '3 февраля 2024',
        rating: 5,
        score: 12,
        reply: {
            actorName: 'Александр Петров',
            characterName: 'Андрей',
            avatarSrc: '/api/v0/assets/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content',
            text: 'Михаил, понимаю. Андрей и задумывался человеком, который сам себя не понимает до последней сцены. Мы долго спорили, стоит ли объяснять его зрителю, и решили оставить вопрос открытым. Попробуйте пересмотреть середину, зная финал.',
            thanks: 9,
        },
    },
    {
        id: 't3',
        author: 'Ольга Ким',
        text: 'Тихое и очень точное кино. Музыка — отдельная история.',
        date: '20 января 2024',
        rating: 8,
        score: 56,
    },
];

function ReviewsActorRepliesScreen() {
    const [activeTab, setActiveTab] = useState(0);
    const [threads, setThreads] = useState<Thread[]>(INITIAL_THREADS);
    const [votes, setVotes] = useState<Record<string, Vote>>({});
    const [draft, setDraft] = useState('');

    const visible = useMemo(() => {
        if (activeTab === 1) return threads.filter((t) => !!t.reply);
        if (activeTab === 2) return threads.filter((t) => t.rating !== undefined && t.rating >= 7);
        if (activeTab === 3) return threads.filter((t) => t.rating !== undefined && t.rating < 7);
        return threads;
    }, [activeTab, threads]);

    const handleSubmit = (value: string) => {
        const text = value.trim();
        if (!text) return;
        setThreads((prev) => [
            { id: `new-${Date.now()}`, author: 'Вы', text, date: 'Только что', score: 0 },
            ...prev,
        ]);
        setDraft('');
        setActiveTab(0);
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Тихий берег · отзывы"
                    onBackClick={() => window.history.back()}
                />
            </Sticky>
            <Section spacingTop={2} spacingBottom={4} sidePadding="None">
                <ScrollableTabs
                    size="small"
                    ariaLabel="Фильтр отзывов"
                    tabs={[
                        { id: 'all', title: 'Все' },
                        { id: 'actor', title: 'С ответом актёра' },
                        { id: 'positive', title: 'Положительные' },
                        { id: 'negative', title: 'Отрицательные' },
                    ]}
                    activeIndex={activeTab}
                    onTabClick={setActiveTab}
                />
            </Section>
            {visible.map((t) => (
                <CandidateReviewThread
                    key={t.id}
                    review={{
                        author: t.author,
                        text: t.text,
                        date: t.date,
                        rating: t.rating,
                        score: t.score,
                        vote: votes[t.id] ?? null,
                    }}
                    reply={t.reply}
                    onVoteChange={(v) => setVotes((prev) => ({ ...prev, [t.id]: v }))}
                />
            ))}
            <Sticky side="bottom">
                <Section spacingTop={2} spacingBottom={4} background="Primary">
                    <TextArea
                        value={draft}
                        onChange={setDraft}
                        placeholder="Напишите отзыв"
                        ariaLabel="Новый отзыв"
                        submitAriaLabel="Отправить отзыв"
                        onSubmit={handleSubmit}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export default ReviewsActorRepliesScreen;
export { ReviewsActorRepliesScreen };
