import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { UserReview } from '@ds/components/UserReview';
import { TextArea } from '@ds/components/TextArea';
import { TabBarApp } from '@ds/components/TabBarApp';

const ACTOR_AVATAR = '/api/v0/assets/by-global-id/gid_asset_870542a020d247f880b5b502cf017d88/content';
const VIEWER_AVATAR = '/api/v0/assets/by-global-id/gid_asset_7c30ce60e65548dcb36cf639cb25cd51/content';

type ActorReply = { id: number; text: string; date: string };

export default function ReviewsActorRepliesScreen() {
    const [replies, setReplies] = useState<ActorReply[]>([
        {
            id: 1,
            text: 'Спасибо, что заметили сцену допроса. Мы переснимали её шесть раз, чтобы найти нужную паузу.',
            date: '14 марта',
        },
    ]);
    const [draft, setDraft] = useState('');

    const handleSubmit = (value: string) => {
        const text = value.trim();
        if (!text) return;
        setReplies((prev) => [...prev, { id: Date.now(), text, date: 'Сейчас' }]);
        setDraft('');
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Оппенгеймер" surface="opaque" />
            </Sticky>

            <Section spacingTop={4} spacingBottom={4} gap="Small">
                <UserReview
                    type="comment"
                    authorName="Анна К."
                    avatarUrl={VIEWER_AVATAR}
                    title="Три часа пролетели незаметно"
                    text="Нолан снова собрал историю из осколков времени. Особенно сильны сцены допроса — актёры держат напряжение без единого лишнего слова."
                    date="12 марта"
                    score={128}
                    defaultVote={null}
                    onVoteChange={() => undefined}
                />
                <Section spacingTop={0} spacingBottom={0} gap="Small">
                    {replies.map((reply) => (
                        <UserReview
                            key={reply.id}
                            type="comment"
                            author="Кейси Аффлек · Актёр · Борис Паш"
                            authorName="Кейси Аффлек"
                            authorRole="Актёр · Борис Паш"
                            avatarUrl={ACTOR_AVATAR}
                            text={reply.text}
                            date={reply.date}
                            score={reply.date === 'Сейчас' ? 0 : 34}
                            defaultVote={null}
                        />
                    ))}
                </Section>
                <TextArea
                    placeholder="Ответить как актёр"
                    ariaLabel="Ответить как актёр"
                    submitAriaLabel="Отправить ответ"
                    value={draft}
                    onChange={setDraft}
                    onSubmit={handleSubmit}
                />
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export { ReviewsActorRepliesScreen };
