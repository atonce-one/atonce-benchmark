import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CandidateSharedPlaylistHeader } from './components/CandidateSharedPlaylistHeader';

type SharedPlaylistInviteAcceptedProps = {
    onBack?: () => void;
    onAddTitles?: () => void;
};

/**
 * ## Page: Shared playlist — invite accepted
 *
 * Screen 2 of 5. Anya accepted the invite: the header shows the cover, the name and both
 * members, then an in-flow empty message and one Add titles button that hands off to the host.
 */
function SharedPlaylistInviteAccepted({ onBack, onAddTitles }: SharedPlaylistInviteAcceptedProps) {
    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <Navbar showStatusBar showBackButton surface="opaque" onBackClick={onBack} />
            </Sticky>
            <CandidateSharedPlaylistHeader
                layout="hero"
                name="Friday movie nights"
                coverSrc="/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content"
                members={[
                    { name: 'You', imageSrc: '/api/v0/assets/by-global-id/gid_asset_b18c0e23ae5341f5adf2461c022a200e/content' },
                    { name: 'Anya Petrova', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c1b5c8c0ad294b659cab9cca99920130/content' },
                ]}
                meta="0 titles · 2 members"
                status="Anya joined your playlist"
                statusTone="success"
                actionLabel=""
                spacingTop={4}
                spacingBottom={2}
            />
            <Section spacingTop={6} spacingBottom={4}>
                <div className="flex flex-col items-center gap-4 text-center">
                    <span className="text-text-base-tertiary" aria-hidden="true">
                        <DefaultIcon name="catalog_add" size={32} color="currentColor" />
                    </span>
                    <p className="m-0 max-w-full font-sans text-caption text-text-base-tertiary">No titles yet. Add the first one</p>
                </div>
            </Section>
            <Section spacingTop={2} spacingBottom={8}>
                <Button style="primary" size={48} label="Add titles" fullWidth onClick={onAddTitles} />
            </Section>
        </>
    );
}

export { SharedPlaylistInviteAccepted };
