import React, { useEffect, useRef, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { Avatar } from '@ds/components/Avatar';
import { EmotionIcon } from '@ds/components/EmotionIcon';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { CandidateSharedPlaylistHeader } from './components/CandidateSharedPlaylistHeader';

type PartyState = 'idle' | 'starting' | 'started';
type EmotionName = 'like' | 'love' | 'neutral' | 'dislike';

type PickerItem = {
    id: string;
    posterSrc: string;
    title: string;
    meta?: string;
    addedBy: { name: string; imageSrc?: string };
    myReaction?: EmotionName | null;
    friendReaction?: EmotionName | null;
};

const YOU_AVATAR = '/api/v0/assets/by-global-id/gid_asset_b18c0e23ae5341f5adf2461c022a200e/content';
const ANYA_AVATAR = '/api/v0/assets/by-global-id/gid_asset_c1b5c8c0ad294b659cab9cca99920130/content';

const REACTION_LABEL: Record<EmotionName, string> = {
    like: 'Like',
    love: 'Love',
    neutral: 'Neutral',
    dislike: 'Dislike',
};

const ROW_PLATE_CLASS: Record<'idle' | 'selected', string> = {
    idle: 'bg-transparent hover:bg-surface-base-plate',
    selected: 'bg-surface-base-selected',
};

const CHECK_CLASS: Record<'idle' | 'selected', string> = {
    idle: 'border-2 border-border-overlay-primary',
    selected: 'bg-surface-brand-primary text-icon-base-primary',
};

const SECONDARY_LINE = 'truncate text-caption font-regular text-text-base-tertiary';

const ITEMS: PickerItem[] = [
    {
        id: 'silence',
        posterSrc: '/api/v0/assets/by-global-id/gid_asset_b19fae55b217403c8e8903bb589b10a3/content',
        title: 'The Silence of the Lambs',
        meta: '1991 · Thriller',
        addedBy: { name: 'Anya', imageSrc: ANYA_AVATAR },
        myReaction: 'love',
        friendReaction: 'love',
    },
    {
        id: 'anora',
        posterSrc: '/api/v0/assets/by-global-id/gid_asset_fa7dd4d961e5436284097cf3c15dd776/content',
        title: 'Anora',
        meta: '2024 · Romantic comedy',
        addedBy: { name: 'You', imageSrc: YOU_AVATAR },
        myReaction: null,
        friendReaction: 'like',
    },
    {
        id: 'interstellar',
        posterSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
        title: 'Interstellar',
        meta: '2014 · Sci-fi',
        addedBy: { name: 'Anya', imageSrc: ANYA_AVATAR },
        myReaction: 'neutral',
        friendReaction: null,
    },
];

/** Display-only reaction faces: never takes taps, so the whole row keeps selecting. */
const ReactionFaces = ({ mine, friend }: { mine?: EmotionName | null; friend?: EmotionName | null }) => {
    if (!mine && !friend) return null;
    const label = [mine ? `Your reaction: ${REACTION_LABEL[mine]}` : null, friend ? `Anya's reaction: ${REACTION_LABEL[friend]}` : null]
        .filter(Boolean)
        .join(', ');
    return (
        <span role="img" aria-label={label} className="pointer-events-none flex shrink-0 items-center gap-1">
            {mine && <EmotionIcon name={mine} size={16} />}
            {friend && (
                <span className="flex items-center justify-center rounded-full bg-surface-base-plate p-px">
                    <EmotionIcon name={friend} size={16} />
                </span>
            )}
        </span>
    );
};

const TitlePicker = ({ items, selectedId, onSelect }: { items: PickerItem[]; selectedId?: string; onSelect: (id: string) => void }) => (
    <Section spacingTop={0} spacingBottom={4} sidePadding="Default" background="Transparent" gap="Medium">
        <div role="radiogroup" className="flex w-full flex-col gap-2 font-sans">
            {items.map((item) => {
                const state = item.id === selectedId ? 'selected' : 'idle';
                return (
                    <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={state === 'selected'}
                        onClick={() => onSelect(item.id)}
                        className={`flex w-full items-center gap-3 rounded-lg p-2 text-left tap-highlight-transparent transition-colors focus-visible:outline-2 focus-visible:outline-border-overlay-strong ${ROW_PLATE_CLASS[state]}`}
                    >
                        <div className="relative h-broad-poster w-broad-poster-image shrink-0 overflow-hidden rounded-md">
                            <img loading="lazy" decoding="async" src={item.posterSrc} alt={item.title} className="block size-full object-cover" />
                        </div>
                        <div className="flex h-broad-poster min-w-0 flex-1 flex-col justify-between">
                            <div className="flex w-full flex-col gap-0.5">
                                <span className="truncate text-body font-medium text-text-base-primary-strong">{item.title}</span>
                                {item.meta && <span className={SECONDARY_LINE}>{item.meta}</span>}
                            </div>
                            <div className="flex min-w-0 items-center gap-1.5">
                                <Avatar
                                    size="athena"
                                    imageSrc={item.addedBy.imageSrc}
                                    letter={item.addedBy.imageSrc ? undefined : item.addedBy.name.slice(0, 1)}
                                    alt={item.addedBy.name}
                                    className="*:rounded-full"
                                />
                                <span className={SECONDARY_LINE}>Added by {item.addedBy.name}</span>
                            </div>
                        </div>
                        <ReactionFaces mine={item.myReaction} friend={item.friendReaction} />
                        <span className={`flex size-6 shrink-0 items-center justify-center rounded-full ${CHECK_CLASS[state]}`}>
                            {state === 'selected' && <SymbolIcon name="check" size={16} color="currentColor" />}
                        </span>
                    </button>
                );
            })}
        </div>
    </Section>
);

/**
 * ## Page: Watch together
 *
 * Screen 5 of the shared playlist flow. Pick one title from the shared playlist and start a
 * synchronized watch party with Anya. Actual playback is a host callback.
 */
function SharedPlaylistWatchPartyScreen() {
    const [selectedId, setSelectedId] = useState<string>('interstellar');
    const [party, setParty] = useState<PartyState>('idle');
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (timer.current) clearTimeout(timer.current);
        };
    }, []);

    const startParty = () => {
        if (!selectedId || party !== 'idle') return;
        setParty('starting');
        timer.current = setTimeout(() => setParty('started'), 1800);
    };

    const joinParty = () => {
        // Actual playback is handled by the host app.
    };

    const status =
        party === 'starting' ? 'Starting watch party…' : party === 'started' ? 'Watch party started' : 'Anya is online';

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Watch together" surface="opaque" />
            </Sticky>

            <CandidateSharedPlaylistHeader
                layout="compact"
                name="Friday movie nights"
                coverSrc="/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content"
                members={[
                    { name: 'You', imageSrc: YOU_AVATAR },
                    { name: 'Anya', imageSrc: ANYA_AVATAR },
                ]}
                meta="You're ready"
                status={status}
                statusTone={party === 'starting' ? 'default' : 'success'}
                spacingTop={4}
                spacingBottom={6}
            />

            <TitlePicker
                items={ITEMS}
                selectedId={selectedId}
                onSelect={(id) => {
                    if (party === 'idle') setSelectedId(id);
                }}
            />

            <Section spacingTop={2} spacingBottom={8}>
                <Button
                    style="primary"
                    size={48}
                    fullWidth
                    label={party === 'started' ? 'Join the party' : 'Watch together'}
                    iconMode={party === 'starting' ? 'withLoader' : 'noIcon'}
                    disabled={!selectedId}
                    onClick={party === 'started' ? joinParty : startParty}
                />
            </Section>
        </>
    );
}

export default SharedPlaylistWatchPartyScreen;
export { SharedPlaylistWatchPartyScreen };
