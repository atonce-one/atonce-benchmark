import React, { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { TabBarApp } from '@ds/components/TabBarApp';
import type { TabBarAppItem } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateHighlightsFeed } from './components/CandidateHighlightsFeed';

const tabBarItems: TabBarAppItem[] = [
    { icon: 'home', label: 'Home' },
    { icon: 'search', label: 'Search' },
    { icon: 'audio', label: 'Audio' },
    { icon: 'favorite', label: 'My ivi' },
    { icon: 'signin', label: 'Sign in' },
];

/**
 * ## Page: match_highlights
 *
 * Post-match highlights for Spartak 2 : 1 Zenit: one clip per screen, vertical snap feed.
 * Transparent StatusBar and TabBarApp float over the feed with disableBodyPadding.
 */
function MatchHighlightsScreen() {
    const [activeSlide, setActiveSlide] = useState(0);
    const [liked, setLiked] = useState(false);
    const [, setFullMatchRequest] = useState<number | null>(null);

    return (
        <>
            <Sticky side="top" disableBodyPadding zIndex={20}>
                <StatusBar layout="compact" surface="transparent" />
            </Sticky>

            <CandidateHighlightsFeed
                activeIndex={activeSlide}
                onSlideChange={(index: number) => {
                    setActiveSlide(index);
                    setLiked(false);
                }}
                isLiked={liked}
                onLikeToggle={(value: boolean) => setLiked(value)}
                onShare={(index: number) => setActiveSlide(index)}
                onCtaClick={(index: number) => setFullMatchRequest(index)}
                ctaLabel="Watch full match"
                likeLabel="Like"
                shareLabel="Share"
                slides={[
                    {
                        id: 'goal-23',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_80e55b4b3b014baf85a9e1782f3fb072/content',
                        alt: 'Spartak striker scores the opening goal',
                        eventLabel: 'Goal',
                        minute: "23'",
                        title: 'Quincy Promes',
                        matchLine: 'Spartak 2 : 1 Zenit · Full time',
                        likesText: '18.4K'
                    },
                    {
                        id: 'save-41',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_80e55b4b3b014baf85a9e1782f3fb072/content',
                        alt: 'Spartak goalkeeper makes a diving save',
                        eventLabel: 'Save',
                        minute: "41'",
                        title: 'Aleksandr Selikhov',
                        matchLine: 'Spartak 2 : 1 Zenit · Full time',
                        likesText: '9.7K'
                    },
                    {
                        id: 'goal-52',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_80e55b4b3b014baf85a9e1782f3fb072/content',
                        alt: 'Zenit forward pulls one back',
                        eventLabel: 'Goal',
                        minute: "52'",
                        title: 'Malcom',
                        matchLine: 'Spartak 2 : 1 Zenit · Full time',
                        likesText: '12.1K'
                    },
                    {
                        id: 'red-card-58',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_80e55b4b3b014baf85a9e1782f3fb072/content',
                        alt: 'Players argue with the referee after a red card',
                        eventLabel: 'Red card',
                        minute: "58'",
                        title: 'Dmitri Chistyakov',
                        matchLine: 'Spartak 2 : 1 Zenit · Full time',
                        likesText: '6.3K'
                    },
                    {
                        id: 'full-time-90',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_80e55b4b3b014baf85a9e1782f3fb072/content',
                        alt: 'Spartak players celebrate at the final whistle',
                        eventLabel: 'Full time',
                        minute: "90+4'",
                        title: 'Spartak celebrate the win',
                        matchLine: 'Spartak 2 : 1 Zenit · Full time',
                        likesText: '24.9K'
                    }
                ]}
            />

            <Sticky side="bottom" disableBodyPadding>
                <TabBarApp items={tabBarItems} activeIndex={0} showGradient={false} />
            </Sticky>
        </>
    );
}

export default MatchHighlightsScreen;
export { MatchHighlightsScreen };
