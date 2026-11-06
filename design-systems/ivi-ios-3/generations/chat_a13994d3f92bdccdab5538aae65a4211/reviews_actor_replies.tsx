import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { TextArea } from '@ds/components/TextArea';
import { Button } from '@ds/components/Button';
import { CandidateReviewThread } from './components/CandidateReviewThread';

type Vote = 'like' | 'dislike' | null;

type Reply = {
    actorName: string;
    role: string;
    avatarUrl?: string;
    text: string;
    date?: string;
};

type Thread = {
    id: string;
    author: string;
    date: string;
    description: string;
    score: number;
    vote: Vote;
    expanded: boolean;
    replies: Reply[];
};

const ACTOR_PHOTO = '/api/v0/assets/by-global-id/gid_asset_b5ab1a6463394442a064f4266b3240ea/content';
const ACTRESS_PHOTO = '/api/v0/assets/by-global-id/gid_asset_783dee6f178240af9a67c7a2ea8db9ff/content';
const FIELD_ID = 'actor-reply-field';

const INITIAL_THREADS: Thread[] = [
    {
        id: 't1',
        author: 'Мария Соколова',
        date: '12 марта 2025',
        description: 'Финал заставил пересмотреть весь фильм заново. Сцена на мосту сыграна так, что мурашки.',
        score: 128,
        vote: null,
        expanded: false,
        replies: [
            {
                actorName: 'Артём Князев',
                role: 'Следователь Громов',
                avatarUrl: ACTOR_PHOTO,
                text: 'Спасибо! Сцену на мосту снимали всю ночь на морозе, рад, что это видно.',
                date: '13 марта 2025',
            },
            {
                actorName: 'Вера Лунина',
                role: 'Аня',
                avatarUrl: ACTRESS_PHOTO,
                text: 'А я на этой сцене плакала по-настоящему. Спасибо, что заметили!',
                date: '14 марта 2025',
            },
        ],
    },
    {
        id: 't2',
        author: 'Игорь Лебедев',
        date: '2 апреля 2025',
        description: 'Неожиданно сильное кино. Жаль, что так мало говорят о втором плане — он держит весь сюжет.',
        score: 42,
        vote: null,
        expanded: false,
        replies: [],
    },
    {
        id: 't3',
        author: 'Ольга Миронова',
        date: '5 апреля 2025',
        description: 'Середина немного затянута, но атмосфера и музыка вытягивают. Громов — лучший персонаж года.',
        score: 17,
        vote: null,
        expanded: false,
        replies: [],
    },
];

function ReviewsActorRepliesScreen() {
    const [threads, setThreads] = useState<Thread[]>(INITIAL_THREADS);
    const [targetId, setTargetId] = useState<string | null>(null);
    const [draft, setDraft] = useState('');

    const target = threads.find((t) => t.id === targetId) ?? null;

    const updateThread = (id: string, patch: (t: Thread) => Thread) => {
        setThreads((prev) => prev.map((t) => (t.id === id ? patch(t) : t)));
    };

    const handleReply = (id: string) => {
        setTargetId(id);
        requestAnimationFrame(() => {
            const field = document.getElementById(FIELD_ID);
            if (field) field.focus();
        });
    };

    const handleSubmit = (value: string) => {
        const text = value.trim();
        if (!text) return;
        const id = targetId ?? threads[0].id;
        updateThread(id, (t) => ({
            ...t,
            expanded: true,
            replies: [
                ...t.replies,
                {
                    actorName: 'Артём Князев',
                    role: 'Следователь Громов',
                    avatarUrl: ACTOR_PHOTO,
                    text,
                    date: 'Только что',
                },
            ],
        }));
        setDraft('');
        setTargetId(null);
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Отзывы" surface="opaque" />
            </Sticky>

            {threads.map((thread, index) => {
                const visibleReplies = thread.expanded ? thread.replies : thread.replies.slice(0, 1);
                const hidden = thread.expanded ? 0 : Math.max(thread.replies.length - 1, 0);
                return (
                    <CandidateReviewThread
                        key={thread.id}
                        spacingTop={index === 0 ? 4 : 0}
                        spacingBottom={6}
                        review={{
                            author: thread.author,
                            date: thread.date,
                            description: thread.description,
                            score: thread.score + (thread.vote === 'like' ? 1 : 0),
                            vote: thread.vote,
                            onVoteChange: (vote) => updateThread(thread.id, (t) => ({ ...t, vote })),
                        }}
                        replies={visibleReplies}
                        collapsedCount={hidden}
                        expanded={thread.expanded && thread.replies.length > 1}
                        replyLabel="Ответить"
                        collapseLabel="Скрыть ответы"
                        onReply={() => handleReply(thread.id)}
                        onToggleReplies={() => updateThread(thread.id, (t) => ({ ...t, expanded: !t.expanded }))}
                    />
                );
            })}

            <Sticky side="bottom">
                <Section background="Primary" spacingTop={3} spacingBottom={6} gap="Tight">
                    {target && (
                        <div className="flex items-center justify-between gap-2">
                            <span className="truncate font-sans text-caption font-medium text-text-base-tertiary">
                                Ответ для {target.author}
                            </span>
                            <Button style="tertiarySubtle" size={32} paddingX="empty" label="Отменить" onClick={() => setTargetId(null)} />
                        </div>
                    )}
                    <TextArea
                        value={draft}
                        onChange={setDraft}
                        onSubmit={handleSubmit}
                        placeholder="Ответ от имени актёра"
                        ariaLabel="Ответ от имени актёра"
                        submitAriaLabel="Отправить ответ"
                        textareaProps={{ id: FIELD_ID }}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export default ReviewsActorRepliesScreen;
export { ReviewsActorRepliesScreen };
