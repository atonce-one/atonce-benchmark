import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import type { TabBarAppItem } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CandidateSharedPlaylistHeader } from './components/CandidateSharedPlaylistHeader';
import { CandidateSharedPlaylistTitleList } from './components/CandidateSharedPlaylistTitleList';

type Reaction = 'like' | 'love' | 'neutral' | 'dislike';

type SharedPlaylistDetailProps = {
    onBackClick?: () => void;
    onActivityClick?: () => void;
    onAddTitles?: () => void;
    /** Opens the shared_playlist_watch_party screen. */
    onWatchTogether?: () => void;
};

const YOU_AVATAR = '/api/v0/assets/by-global-id/gid_asset_b18c0e23ae5341f5adf2461c022a200e/content';
const ANYA_AVATAR = '/api/v0/assets/by-global-id/gid_asset_c1b5c8c0ad294b659cab9cca99920130/content';

const TAB_BAR_ITEMS: TabBarAppItem[] = [
    { icon: 'home', label: 'Home' },
    { icon: 'search', label: 'Search' },
    { icon: 'audio', label: 'Audio' },
    { icon: 'favorite', label: 'My Stuff' },
    { icon: 'signin', label: 'Sign in' },
];

/**
 * ## Page: Shared playlist detail
 *
 * Screen 3 of the shared playlist flow. Navbar (back, playlist title, "Activity") pinned top,
 * TabBarApp (My Stuff active) pinned bottom. Body: compact shared playlist header with
 * "Add titles", the three titles with who added each one and a per-row reaction, and a
 * "Watch together" button that starts a watch party.
 */
function SharedPlaylistDetailScreen({ onBackClick, onActivityClick, onAddTitles, onWatchTogether }: SharedPlaylistDetailProps) {
    const [reactions, setReactions] = useState<Record<string, Reaction | null>>({
        silence: 'love',
        anora: null,
        interstellar: 'neutral',
    });

    const handleReactionChange = (id: string, reaction: Reaction | null) => {
        setReactions((prev) => ({ ...prev, [id]: reaction }));
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    onBackClick={onBackClick}
                    showTitle
                    title="Friday movie nights"
                    showExtraButton
                    extraButtonText="Activity"
                    onExtraClick={onActivityClick}
                />
            </Sticky>

            <CandidateSharedPlaylistHeader
                layout="compact"
                name="Friday movie nights"
                coverSrc="/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content"
                members={[
                    { name: 'You', imageSrc: YOU_AVATAR },
                    { name: 'Anya', imageSrc: ANYA_AVATAR },
                ]}
                meta="3 titles · 2 members"
                status=""
                actionLabel="Add titles"
                onAction={onAddTitles}
                spacingTop={4}
                spacingBottom={6}
            />

            <CandidateSharedPlaylistTitleList
                mode="react"
                onReactionChange={handleReactionChange}
                items={[
                    {
                        id: 'silence',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_b19fae55b217403c8e8903bb589b10a3/content',
                        title: 'The Silence of the Lambs',
                        meta: '1991 · Thriller',
                        addedBy: { name: 'Anya', imageSrc: ANYA_AVATAR },
                        myReaction: reactions.silence,
                        friendReaction: 'love',
                    },
                    {
                        id: 'anora',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_fa7dd4d961e5436284097cf3c15dd776/content',
                        title: 'Anora',
                        meta: '2024 · Romantic comedy',
                        addedBy: { name: 'You', imageSrc: YOU_AVATAR },
                        myReaction: reactions.anora,
                        friendReaction: 'like',
                    },
                    {
                        id: 'interstellar',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
                        title: 'Interstellar',
                        meta: '2014 · Sci-fi',
                        addedBy: { name: 'Anya', imageSrc: ANYA_AVATAR },
                        myReaction: reactions.interstellar,
                        friendReaction: null,
                    },
                ]}
            />

            <Section spacingTop={6} spacingBottom={8}>
                <Button style="primary" size={48} fullWidth label="Watch together" onClick={onWatchTogether} />
            </Section>

            <Sticky side="bottom">
                <TabBarApp items={TAB_BAR_ITEMS} activeIndex={3} showGradient />
            </Sticky>
        </>
    );
}

export default SharedPlaylistDetailScreen;
export { SharedPlaylistDetailScreen };
