import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import { CandidateProfileCreatedHero } from './components/CandidateProfileCreatedHero';

function KidsProfileReadyScreen() {
    const [starting, setStarting] = useState(false);

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} />
            </Sticky>

            <CandidateProfileCreatedHero
                avatarSrc="/api/v0/assets/by-global-id/gid_asset_490071a1a95b45d997dff7be94864fdb/content"
                avatarAlt="Kitten character avatar for Mia"
                title="Mia's profile is ready"
                subtitle="Cartoons and films up to 6+"
            />

            <CellGroup title="Profile settings">
                <Cell title="Age rating" meta="6+" actionType="empty" hasDivider />
                <Cell title="Exit PIN" meta="On" actionType="empty" hasDivider />
                <Cell title="Daily limit" meta="1 h 30 min" actionType="empty" hasDivider />
                <Cell title="Bedtime lock" meta="21:00–07:00" actionType="empty" />
            </CellGroup>

            <Section spacingTop={6} spacingBottom={8} gap="Small">
                <Button
                    style="primary"
                    size={48}
                    fullWidth
                    label="Start watching"
                    iconMode={starting ? 'withLoader' : 'noIcon'}
                    state={starting ? 'pressed' : 'idle'}
                    ariaPressed={starting}
                    onClick={() => setStarting(true)}
                />
                <Button
                    style="secondaryOverlay"
                    size={48}
                    fullWidth
                    label="Edit settings"
                    href="kids_parental_controls"
                />
            </Section>
        </>
    );
}

export default KidsProfileReadyScreen;
export { KidsProfileReadyScreen };
