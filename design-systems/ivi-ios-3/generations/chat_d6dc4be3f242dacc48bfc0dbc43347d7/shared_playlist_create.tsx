import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Input } from '@ds/components/Input';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { Button } from '@ds/components/Button';
import { CandidatePlaylistCoverPicker } from './components/CandidatePlaylistCoverPicker';

export default function SharedPlaylistCreate() {
    const [coverId, setCoverId] = useState('paradiso');
    const [name, setName] = useState('Friday movie nights');
    const [invitedId, setInvitedId] = useState<string | null>(null);

    const toggleInvite = (id: string) => {
        setInvitedId((current) => (current === id ? null : id));
    };

    const canCreate = name.trim().length > 0 && invitedId !== null;

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="New shared playlist" surface="opaque" />
            </Sticky>
            <CandidatePlaylistCoverPicker
                spacingTop={4}
                value={coverId}
                onChange={setCoverId}
                covers={[
                    { id: 'paradiso', imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content', alt: 'Cinema Paradiso' },
                    { id: 'kitchen', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c1c4d85e8ee340e5bb2a5c9c6088f5b1/content', alt: 'Warm kitchen still' },
                    { id: 'system', imageSrc: '/api/v0/assets/by-global-id/gid_asset_9726c4054197469099cf3153f6549c5d/content', alt: 'Night shift still' },
                    { id: 'city', imageSrc: '/api/v0/assets/by-global-id/gid_asset_6725057a7f2a4012b3c4757976f1e714/content', alt: 'City at night still' },
                    { id: 'noir', imageSrc: '/api/v0/assets/by-global-id/gid_asset_a05e33122be44477bda49176eb937cc7/content', alt: 'Noir still' },
                ]}
            />
            <Section spacingTop={0} spacingBottom={6}>
                <Input value={name} onChange={setName} placeholder="Playlist name" ariaLabel="Playlist name" />
            </Section>
            <CellGroup title="Invite a friend" spacingTop={0} spacingBottom={6}>
                <Cell
                    title="Anya Petrova"
                    leftSideType="avatar"
                    leftSide={<Avatar size="athena" imageSrc="/api/v0/assets/by-global-id/gid_asset_c1b5c8c0ad294b659cab9cca99920130/content" alt="Anya Petrova" />}
                    actionType="buttonRight"
                    buttonText={invitedId === 'anya' ? 'Invited' : 'Invite'}
                    buttonStyle={invitedId === 'anya' ? 'success' : 'secondaryOverlay'}
                    onAction={() => toggleInvite('anya')}
                />
                <Cell
                    title="Max Orlov"
                    leftSideType="avatar"
                    leftSide={<Avatar size="athena" imageSrc="/api/v0/assets/by-global-id/gid_asset_b5ab1a6463394442a064f4266b3240ea/content" alt="Max Orlov" />}
                    actionType="buttonRight"
                    buttonText={invitedId === 'max' ? 'Invited' : 'Invite'}
                    buttonStyle={invitedId === 'max' ? 'success' : 'secondaryOverlay'}
                    onAction={() => toggleInvite('max')}
                />
                <Cell
                    title="Lena Kim"
                    leftSideType="avatar"
                    leftSide={<Avatar size="athena" imageSrc="/api/v0/assets/by-global-id/gid_asset_cb8dca91253f4e74b5d6a6e43fe81452/content" alt="Lena Kim" />}
                    actionType="buttonRight"
                    buttonText={invitedId === 'lena' ? 'Invited' : 'Invite'}
                    buttonStyle={invitedId === 'lena' ? 'success' : 'secondaryOverlay'}
                    onAction={() => toggleInvite('lena')}
                />
            </CellGroup>
            <Section spacingTop={0} spacingBottom={8}>
                <Button style="primary" size={48} fullWidth label="Create playlist" disabled={!canCreate} />
            </Section>
        </>
    );
}

export { SharedPlaylistCreate };
