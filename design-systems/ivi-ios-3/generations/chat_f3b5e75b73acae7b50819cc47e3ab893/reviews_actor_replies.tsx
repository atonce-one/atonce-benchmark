import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateReviewThread } from './components/CandidateReviewThread';

type Vote = 'like' | 'dislike' | null;

function ReviewsActorRepliesScreen() {
    const [activeTab, setActiveTab] = useState(0);
    const [voteFirst, setVoteFirst] = useState<Vote>(null);
    const [voteSecond, setVoteSecond] = useState<Vote>('like');
    const [voteThird, setVoteThird] = useState<Vote>(null);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Анора"
                    onBackClick={() => window.history.back()}
                />
            </Sticky>
            <CandidateReviewThread
                spacingTop={4}
                spacingBottom={6}
                defaultExpanded
                threads={[
                    {
                        review: {
                            author: 'Марина К.',
                            text: 'Ани получилась живой и смелой. Сцена в доме в Бруклине — смешно и страшно одновременно, весь зал не дышал.',
                            date: '12 марта 2025',
                            score: 128,
                            vote: voteFirst,
                            onVoteChange: setVoteFirst,
                        },
                        reply: {
                            avatarSrc: '/api/v0/assets/by-global-id/gid_asset_1709dc1d9ffe411a88466077a735e48d/content',
                            name: 'Майки Мэдисон',
                            role: 'Ани',
                            text: 'Марина, спасибо! Эту сцену мы снимали почти неделю, рада, что она работает.',
                            date: '14 марта 2025',
                        },
                    },
                    {
                        review: {
                            author: 'Алексей П.',
                            text: 'Вторая половина затянута, а финал оставил больше вопросов, чем ответов. Ждал другого.',
                            date: '2 апреля 2025',
                            score: 46,
                            vote: voteSecond,
                            onVoteChange: setVoteSecond,
                        },
                        reply: {
                            avatarSrc: '/api/v0/assets/by-global-id/gid_asset_f5e08d2c95eb45b99016f4aa46a55025/content',
                            name: 'Юра Борисов',
                            role: 'Игорь',
                            text: 'Алексей, финал и задуман тихим — без готового ответа. Попробуйте пересмотреть последнюю сцену в машине.',
                            date: '3 апреля 2025',
                        },
                    },
                    {
                        review: {
                            author: 'Ольга В.',
                            text: 'Смотрела дважды. Отличный темп и много живого юмора, музыка тоже в точку.',
                            date: '18 апреля 2025',
                            score: 21,
                            vote: voteThird,
                            onVoteChange: setVoteThird,
                        },
                    },
                ]}
            />
            <Sticky side="bottom">
                <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
            </Sticky>
        </>
    );
}

export default ReviewsActorRepliesScreen;
export { ReviewsActorRepliesScreen };
