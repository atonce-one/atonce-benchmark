import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { DeviceIcon } from '@ds/components/DeviceIcon';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Sync conflict
 *
 * Decision sheet shown when two devices play the same title: choose the device that keeps
 * playing and the progress point to save, then confirm.
 */
function SyncConflictScreen() {
    const [device, setDevice] = useState<'tv' | 'phone'>('tv');
    const [progress, setProgress] = useState<'furthest' | 'phone'>('furthest');

    const check = <SymbolIcon name="selected" size={20} />;

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation showBackButton={false}
                    showExtraButton extraButtonIcon="close" onExtraClick={() => window.history.back()}
                    showCloseButton closeButtonPosition="right"
                    onCloseClick={() => window.history.back()} />
            </Sticky>

            <Section gap="Medium" spacingBottom={6}>
                <BlockHeader header="Playing on two devices" size="section" composition="chep"
                    subheader="The Last Frontier is playing on Living Room TV and this iPhone" />
            </Section>

            <CellGroup title="Keep watching on" spacingBottom={6} sidePadding="Default">
                <Cell size="regular" style="primary" title="Living Room TV" subtitle="at 32:14"
                    leftSideType="icon" leftSide={<DeviceIcon name="smart_tv" size={32} />} iconSize={32}
                    actionType="empty" trailingView={device === 'tv' ? check : undefined}
                    onAction={() => setDevice('tv')} />
                <Cell size="regular" style="primary" title="This iPhone" subtitle="at 28:40"
                    leftSideType="icon" leftSide={<DeviceIcon name="telephone" size={32} />} iconSize={32}
                    actionType="empty" trailingView={device === 'phone' ? check : undefined}
                    onAction={() => setDevice('phone')} />
            </CellGroup>

            <CellGroup title="Save progress" spacingBottom={6} sidePadding="Default">
                <Cell size="medium" style="primary" title="Furthest point · 32:14"
                    actionType="empty" trailingView={progress === 'furthest' ? check : undefined}
                    onAction={() => setProgress('furthest')} />
                <Cell size="medium" style="primary" title="From this iPhone · 28:40"
                    actionType="empty" trailingView={progress === 'phone' ? check : undefined}
                    onAction={() => setProgress('phone')} />
            </CellGroup>

            <Section spacingBottom={6}>
                <Button label="Confirm" style="primary" size={56} fullWidth
                    onClick={() => window.history.back()} />
            </Section>
        </>
    );
}

export { SyncConflictScreen };
