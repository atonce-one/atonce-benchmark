import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { TextArea } from '@ds/components/TextArea';
import { CandidatePlaylistActivityFeed } from './components/CandidatePlaylistActivityFeed';

type FeedGroups = NonNullable<React.ComponentProps<typeof CandidatePlaylistActivityFeed>['groups']>;

const YOU_AVATAR = '/api/v0/assets/by-global-id/gid_asset_b18c0e23ae5341f5adf2461c022a200e/content';
const ANYA_AVATAR = '/api/v0/assets/by-global-id/gid_asset_c1b5c8c0ad294b659cab9cca99920130/content';

export default function SharedPlaylistActivity() {
    const [draft, setDraft] = useState('');
    const [count, setCount] = useState(0);
    const [groups, setGroups] = useState<FeedGroups>([
        {
            label: 'Today',
            events: [
                {
                    id: 'e1',
                    type: 'comment',
                    actor: { name: 'Anya', imageSrc: ANYA_AVATAR },
                    text: 'Anya commented on Interstellar',
                    time: '12 min ago',
                    comment: 'Saving this for Friday!',
                },
                {
                    id: 'e2',
                    type: 'added',
                    actor: { name: 'Anya', imageSrc: ANYA_AVATAR },
                    text: 'Anya added Interstellar',
                    time: '20 min ago',
                    posterSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
                },
            ],
        },
        {
            label: 'Yesterday',
            events: [
                {
                    id: 'e3',
                    type: 'reaction',
                    actor: { name: 'You', imageSrc: YOU_AVATAR },
                    text: 'You reacted to The Silence of the Lambs',
                    time: '22:10',
                    reaction: 'love',
                },
                {
                    id: 'e4',
                    type: 'added',
                    actor: { name: 'You', imageSrc: YOU_AVATAR },
                    text: 'You added Anora',
                    time: '21:40',
                    posterSrc: '/api/v0/assets/by-global-id/gid_asset_fa7dd4d961e5436284097cf3c15dd776/content',
                },
                {
                    id: 'e5',
                    type: 'added',
                    actor: { name: 'Anya', imageSrc: ANYA_AVATAR },
                    text: 'Anya added The Silence of the Lambs',
                    time: '21:15',
                    posterSrc: '/api/v0/assets/by-global-id/gid_asset_b19fae55b217403c8e8903bb589b10a3/content',
                },
            ],
        },
    ]);

    const handleSubmit = (value: string) => {
        const text = value.trim();
        if (!text) return;
        const next = count + 1;
        setCount(next);
        setGroups((current) => {
            const event: FeedGroups[number]['events'][number] = {
                id: `new-${next}`,
                type: 'comment',
                actor: { name: 'You', imageSrc: YOU_AVATAR },
                text: 'You left a comment',
                time: 'Just now',
                comment: text,
            };
            if (current.length > 0 && current[0].label === 'Today') {
                const [first, ...rest] = current;
                return [{ ...first, events: [event, ...first.events] }, ...rest];
            }
            return [{ label: 'Today', events: [event] }, ...current];
        });
        setDraft('');
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Activity" surface="opaque" />
            </Sticky>

            <CandidatePlaylistActivityFeed groups={groups} spacingTop={2} spacingBottom={6} />

            <Sticky side="bottom">
                <Section background="Primary" spacingTop={3} spacingBottom={6}>
                    <TextArea
                        value={draft}
                        onChange={setDraft}
                        onSubmit={handleSubmit}
                        placeholder="Write a comment"
                        ariaLabel="Write a comment"
                        submitAriaLabel="Send comment"
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { SharedPlaylistActivity };
