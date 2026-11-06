import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { RatingSection } from '@ds/components/RatingSection';
import { Section } from '@ds/components/Section';
import { UserReview } from '@ds/components/UserReview';
import { TextArea } from '@ds/components/TextArea';
import { TabBarApp } from '@ds/components/TabBarApp';

type Vote = 'like' | 'dislike' | null;

interface Reply {
    id: number;
    text: string;
    vote: Vote;
}

export default function ReviewsActorReplies() {
    const [firstVote, setFirstVote] = useState<Vote>(null);
    const [actorVote, setActorVote] = useState<Vote>('like');
    const [secondVote, setSecondVote] = useState<Vote>(null);
    const [replies, setReplies] = useState<Reply[]>([]);
    const [draft, setDraft] = useState('');

    const handleSubmit = (value: string) => {
        const text = value.trim();
        if (!text) return;
        setReplies((prev) => [...prev, { id: Date.now(), text, vote: null }]);
        setDraft('');
    };

    const setReplyVote = (id: number, vote: Vote) => {
        setReplies((prev) => prev.map((r) => (r.id === id ? { ...r, vote } : r)));
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Матрица" />
            </Sticky>

            <RatingSection content="rate" rating={8.7} />

            <Section gap="Small" spacingTop={4} spacingBottom={4}>
                <UserReview
                    type="comment"
                    authorName="Алексей Смирнов"
                    avatarUrl="/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content"
                    date="12 марта 2026"
                    text="Пересмотрел спустя двадцать лет — и снова мурашки. Сцена в метро до сих пор лучшая драка в кино."
                    score={128}
                    vote={firstVote}
                    onVoteChange={setFirstVote}
                />
                <UserReview
                    type="comment"
                    authorName="Киану Ривз"
                    authorRole="Актёр · исполнитель главной роли"
                    avatarUrl="/api/v0/assets/by-global-id/gid_asset_fb15c5423b604b6aba66576fcc600236/content"
                    date="13 марта 2026"
                    text="Спасибо! Эту сцену мы репетировали несколько месяцев. Рад, что она до сих пор работает."
                    score="2k"
                    vote={actorVote}
                    onVoteChange={setActorVote}
                />
                {replies.map((reply) => (
                    <UserReview
                        key={reply.id}
                        type="comment"
                        authorName="Вы"
                        date="Только что"
                        text={reply.text}
                        score={0}
                        vote={reply.vote}
                        onVoteChange={(vote) => setReplyVote(reply.id, vote)}
                    />
                ))}
                <UserReview
                    type="comment"
                    authorName="Марина Козлова"
                    avatarUrl="/api/v0/assets/by-global-id/gid_asset_cf4b372904b6450c818288b7cc4757e8/content"
                    date="10 марта 2026"
                    text="Философия глубже, чем кажется. После финала долго не могла понять, где реальность."
                    score={57}
                    vote={secondVote}
                    onVoteChange={setSecondVote}
                />
            </Section>

            <Section spacingTop={2} spacingBottom={6}>
                <TextArea
                    placeholder="Ответить на отзыв"
                    value={draft}
                    onChange={setDraft}
                    onSubmit={handleSubmit}
                    submitAriaLabel="Отправить ответ"
                    ariaLabel="Ответ на отзыв"
                />
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export { ReviewsActorReplies };
