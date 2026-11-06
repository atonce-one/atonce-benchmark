import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { PromoCard } from '@ds/components/PromoCard';
import { Section } from '@ds/components/Section';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

function QuizHome() {
    const [activeTab, setActiveTab] = useState(0);
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar account={{ title: 'Alex', letter: 'A', unread: true }} />
            </Sticky>
            <Section spacingTop={4} spacingBottom={8}>
                <PromoCard
                    imageSrc="/api/v0/assets/by-global-id/gid_asset_e6625e9b731d46ef8777611e32ae2c3a/content"
                    title="Daily movie quiz"
                    badgeText="New"
                    text="5 frames · 15 seconds each · win up to 7 free days"
                    actionTitle="Play now"
                    onClick={() => { window.location.hash = 'quiz_question'; }}
                />
            </Section>
            <PosterShelf
                header="Popular this week"
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_d163372905984186a09bf555242fe192/content', alt: 'The Matrix', ageValue: '16+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content', alt: 'The Wolf of Wall Street', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5574519641b9469db1f8ac480ebac934/content', alt: 'The Shawshank Redemption', ageValue: '16+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content', alt: 'The Green Mile', ageValue: '16+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_07428f912e1e4116a6c04448cf795e63/content', alt: 'Sunset Boulevard', ageValue: '12+' },
                ]}
            />
            <Sticky side="bottom">
                <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
            </Sticky>
        </>
    );
}

export { QuizHome };
