import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { UserReview } from '@ds/components/UserReview';
import { TextArea } from '@ds/components/TextArea';
import { TabBarApp } from '@ds/components/TabBarApp';

type Vote = 'like' | 'dislike' | null;

const ACTOR_AVATAR = '/api/v0/assets/by-global-id/gid_asset_f5e08d2c95eb45b99016f4aa46a55025/content';
const VIEWER_ONE_AVATAR = '/api/v0/assets/by-global-id/gid_asset_b5ab1a6463394442a064f4266b3240ea/content';
const VIEWER_TWO_AVATAR = '/api/v0/assets/by-global-id/gid_asset_288695ed02dd412aba72e8861859fedb/content';

function ReviewsActorRepliesScreen() {
    const [votes, setVotes] = useState<Record<string, Vote>>({
        viewerOne: 'like',
        actorReply: null,
        viewerTwo: null,
    });
    const [draft, setDraft] = useState('');
    const [replies, setReplies] = useState<{ id: number; text: string; vote: Vote }[]>([]);

    const setVote = (key: string, vote: Vote) => setVotes((prev) => ({ ...prev, [key]: vote }));

    const handleSubmit = (value: string) => {
        const text = value.trim();
        if (!text) return;
        setReplies((prev) => [...prev, { id: Date.now(), text, vote: null }]);
        setDraft('');
    };

    const setReplyVote = (id: number, vote: Vote) =>
        setReplies((prev) => prev.map((r) => (r.id === id ? { ...r, vote } : r)));

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Отзывы" />
            </Sticky>

            <Section spacingTop={4} spacingBottom={4} gap="Tight">
                <UserReview
                    type="comment"
                    authorName="Михаил"
                    avatarUrl={VIEWER_ONE_AVATAR}
                    text="Игорь получился самым живым героем фильма. Молчит почти всё время, а понятно всё без слов."
                    date="12 марта"
                    score={128}
                    vote={votes.viewerOne}
                    onVoteChange={(v) => setVote('viewerOne', v)}
                />
                <UserReview
                    type="comment"
                    authorName="Юра Борисов"
                    authorRole="Актёр · роль Игоря"
                    avatarUrl={ACTOR_AVATAR}
                    text="Спасибо! Мы с режиссёром долго искали, как сыграть тишину. Рад, что это считывается."
                    date="13 марта"
                    score={342}
                    vote={votes.actorReply}
                    onVoteChange={(v) => setVote('actorReply', v)}
                />
            </Section>

            <Section spacingTop={4} spacingBottom={4} gap="Tight">
                <UserReview
                    type="comment"
                    authorName="Гаурав"
                    avatarUrl={VIEWER_TWO_AVATAR}
                    text="Финал оставил много вопросов. Интересно, что думал Игорь в последней сцене в машине?"
                    date="15 марта"
                    score={57}
                    vote={votes.viewerTwo}
                    onVoteChange={(v) => setVote('viewerTwo', v)}
                />
                {replies.map((reply) => (
                    <UserReview
                        key={reply.id}
                        type="comment"
                        authorName="Юра Борисов"
                        authorRole="Актёр · роль Игоря"
                        avatarUrl={ACTOR_AVATAR}
                        text={reply.text}
                        date="Только что"
                        score={0}
                        vote={reply.vote}
                        onVoteChange={(v) => setReplyVote(reply.id, v)}
                    />
                ))}
            </Section>

            <Section spacingTop={2} spacingBottom={6}>
                <TextArea
                    placeholder="Ответить как актёр"
                    value={draft}
                    onChange={setDraft}
                    onSubmit={handleSubmit}
                    submitAriaLabel="Отправить ответ"
                    ariaLabel="Ответ актёра"
                />
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export default ReviewsActorRepliesScreen;
export { ReviewsActorRepliesScreen };
