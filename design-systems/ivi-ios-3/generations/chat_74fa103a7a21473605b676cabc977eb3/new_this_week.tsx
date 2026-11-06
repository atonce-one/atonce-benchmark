import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateTrailerReleaseCard } from './components/CandidateTrailerReleaseCard';
import { CandidateComingSoonShelf } from './components/CandidateComingSoonShelf';

type Filter = 'all' | 'films' | 'series' | 'kids';

const COMING_FRIDAY = [
    { title: 'Wednesday', posterSrc: '/api/v0/assets/by-global-id/gid_asset_9dd1ef1ecc1641b9b2bdeef54a397ae9/content', dateText: 'Friday, 14 March' },
    { title: 'The Pianist', posterSrc: '/api/v0/assets/by-global-id/gid_asset_fa4bf8260c4b4ea2b0b5bb34ccb4474f/content', dateText: 'Friday, 14 March' },
    { title: 'Radical', posterSrc: '/api/v0/assets/by-global-id/gid_asset_b9d7291b7dec47349fa36fd4910030f7/content', dateText: 'Friday, 14 March' },
    { title: 'Whiplash', posterSrc: '/api/v0/assets/by-global-id/gid_asset_c310f7f9fa364a27add3cc02e39fd6d2/content', dateText: 'Friday, 14 March' },
];

function NewThisWeekScreen() {
    const [filter, setFilter] = useState<Filter>('all');
    const [soundId, setSoundId] = useState<string | null>(null);
    const [inList, setInList] = useState<Record<string, boolean>>({});
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const filters: Filter[] = ['all', 'films', 'series', 'kids'];
    const show = (type: Filter) => filter === 'all' || filter === type;
    const muteHandler = (id: string) => (muted: boolean) => setSoundId(muted ? null : id);
    const listHandler = (id: string) => (value: boolean) => setInList((current) => ({ ...current, [id]: value }));
    const expand = (id: string) => () => {
        setExpandedId(id);
        setSoundId(id);
    };
    const collapse = () => {
        setExpandedId(null);
        setSoundId(null);
    };

    if (expandedId === 'poor_things') {
        return (
            <CandidateTrailerReleaseCard
                mode="expanded"
                title="Poor Things"
                metadata={['Comedy', '7,9', '18+']}
                releaseLabel="New on Monday"
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_a6eb1f3e15a7490697ad2b034a27efb9/content"
                muted={false}
                onMutedChange={muteHandler('poor_things')}
                inList={Boolean(inList.poor_things)}
                onInListChange={listHandler('poor_things')}
                onCollapse={collapse}
                spacingBottom={0}
            />
        );
    }
    if (expandedId === 'last_of_us') {
        return (
            <CandidateTrailerReleaseCard
                mode="expanded"
                title="The Last of Us"
                metadata={['Drama', '8,7', '18+']}
                releaseLabel="New on Tuesday"
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_fc984f9e2d5d4786acc728eb9b554612/content"
                muted={false}
                onMutedChange={muteHandler('last_of_us')}
                inList={Boolean(inList.last_of_us)}
                onInListChange={listHandler('last_of_us')}
                onCollapse={collapse}
                spacingBottom={0}
            />
        );
    }
    if (expandedId === 'penguin') {
        return (
            <CandidateTrailerReleaseCard
                mode="expanded"
                title="The Penguin"
                metadata={['Crime', '8,4', '18+']}
                releaseLabel="New on Wednesday"
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_a05e33122be44477bda49176eb937cc7/content"
                muted={false}
                onMutedChange={muteHandler('penguin')}
                inList={Boolean(inList.penguin)}
                onInListChange={listHandler('penguin')}
                onCollapse={collapse}
                spacingBottom={0}
            />
        );
    }
    if (expandedId === 'um_khrum') {
        return (
            <CandidateTrailerReleaseCard
                mode="expanded"
                title="Um and Khrum"
                metadata={['Animation', '7,6', '0+']}
                releaseLabel="New on Thursday"
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_e17e671644954cf0bd73767f513aa0b2/content"
                muted={false}
                onMutedChange={muteHandler('um_khrum')}
                inList={Boolean(inList.um_khrum)}
                onInListChange={listHandler('um_khrum')}
                onCollapse={collapse}
                spacingBottom={0}
            />
        );
    }

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar size="large" style="trugu" showTitle title="New this week" showBackButton={false} surface="opaque" />
            </Sticky>
            <CategoryTabs
                variant="feed"
                spacingTop={2}
                spacingBottom={4}
                onItemClick={(index) => setFilter(filters[index] ?? 'all')}
                items={[
                    { label: 'All', status: filter === 'all' ? 'selected' : 'idle', showIcon: false },
                    { label: 'Films', status: filter === 'films' ? 'selected' : 'idle', showIcon: false },
                    { label: 'Series', status: filter === 'series' ? 'selected' : 'idle', showIcon: false },
                    { label: 'Kids', status: filter === 'kids' ? 'selected' : 'idle', showIcon: false },
                ]}
            />
            {show('films') && (
                <CandidateTrailerReleaseCard
                    mode="card"
                    title="Poor Things"
                    metadata={['Comedy', '7,9', '18+']}
                    releaseLabel="New on Monday"
                    videoSrc=""
                    posterSrc="/api/v0/assets/by-global-id/gid_asset_a6eb1f3e15a7490697ad2b034a27efb9/content"
                    autoPlay
                    loop
                    pauseOffscreen
                    muted={soundId !== 'poor_things'}
                    onMutedChange={muteHandler('poor_things')}
                    inList={Boolean(inList.poor_things)}
                    onInListChange={listHandler('poor_things')}
                    onExpand={expand('poor_things')}
                />
            )}
            {show('series') && (
                <CandidateTrailerReleaseCard
                    mode="card"
                    title="The Last of Us"
                    metadata={['Drama', '8,7', '18+']}
                    releaseLabel="New on Tuesday"
                    videoSrc=""
                    posterSrc="/api/v0/assets/by-global-id/gid_asset_fc984f9e2d5d4786acc728eb9b554612/content"
                    autoPlay
                    loop
                    pauseOffscreen
                    muted={soundId !== 'last_of_us'}
                    onMutedChange={muteHandler('last_of_us')}
                    inList={Boolean(inList.last_of_us)}
                    onInListChange={listHandler('last_of_us')}
                    onExpand={expand('last_of_us')}
                />
            )}
            {show('series') && (
                <CandidateTrailerReleaseCard
                    mode="card"
                    title="The Penguin"
                    metadata={['Crime', '8,4', '18+']}
                    releaseLabel="New on Wednesday"
                    videoSrc=""
                    posterSrc="/api/v0/assets/by-global-id/gid_asset_a05e33122be44477bda49176eb937cc7/content"
                    autoPlay
                    loop
                    pauseOffscreen
                    muted={soundId !== 'penguin'}
                    onMutedChange={muteHandler('penguin')}
                    inList={Boolean(inList.penguin)}
                    onInListChange={listHandler('penguin')}
                    onExpand={expand('penguin')}
                />
            )}
            {show('kids') && (
                <CandidateTrailerReleaseCard
                    mode="card"
                    title="Um and Khrum"
                    metadata={['Animation', '7,6', '0+']}
                    releaseLabel="New on Thursday"
                    videoSrc=""
                    posterSrc="/api/v0/assets/by-global-id/gid_asset_e17e671644954cf0bd73767f513aa0b2/content"
                    autoPlay
                    loop
                    pauseOffscreen
                    muted={soundId !== 'um_khrum'}
                    onMutedChange={muteHandler('um_khrum')}
                    inList={Boolean(inList.um_khrum)}
                    onInListChange={listHandler('um_khrum')}
                    onExpand={expand('um_khrum')}
                />
            )}
            <CandidateComingSoonShelf header="Coming Friday" items={COMING_FRIDAY} spacingTop={4} />
            <Sticky side="bottom">
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export default NewThisWeekScreen;
export { NewThisWeekScreen };
