import React, { useState } from 'react';
import { Sheet } from '@ds/components/Sheet';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';

/**
 * ## Page: Track detail sheet
 *
 * Bottom sheet for 'Dreams' by Fleetwood Mac from the Poor Things soundtrack.
 */
function TrackDetailSheet() {
    const [added, setAdded] = useState(false);
    const noop = () => {};

    return (
        <>
            <Sheet
                top={
                    <Navbar
                        showStatusBar
                        showNavigation
                        showBackButton={false}
                        showCloseButton
                        closeButtonPosition="right"
                        onCloseClick={noop}
                    />
                }
            >
                <Section spacingTop={2} spacingBottom={4}>
                    <BlockHeader
                        size="section"
                        composition="zel"
                        thumbnail="/api/v0/assets/by-global-id/gid_asset_ff39324867cf41ab9b455159b19ccedf/content"
                        header="Dreams"
                        title="Fleetwood Mac · Scene at 00:47:15"
                        arrowMode="none"
                    />
                </Section>
                <CellGroup title="Open in music app" sidePadding="Default">
                    <Cell
                        size="regular"
                        title="Apple Music"
                        actionType="empty"
                        trailingView={<DefaultIcon name="external_link" size={20} />}
                        onAction={noop}
                    />
                    <Cell
                        size="regular"
                        title="Spotify"
                        actionType="empty"
                        trailingView={<DefaultIcon name="external_link" size={20} />}
                        onAction={noop}
                    />
                    <Cell
                        size="regular"
                        title="Yandex Music"
                        actionType="empty"
                        trailingView={<DefaultIcon name="external_link" size={20} />}
                        onAction={noop}
                    />
                </CellGroup>
                <Section spacingTop={6} spacingBottom={8}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label={added ? 'Added to playlist' : 'Add all to playlist'}
                        disabled={added}
                        onClick={() => setAdded(true)}
                    />
                </Section>
            </Sheet>
        </>
    );
}

export { TrackDetailSheet };
