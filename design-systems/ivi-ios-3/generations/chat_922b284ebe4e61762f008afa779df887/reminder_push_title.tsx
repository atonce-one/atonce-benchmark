import React, { useState } from 'react';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidatePushNotificationPreview } from './components/CandidatePushNotificationPreview';

type ReminderPushTitleProps = {
    onOpen?: () => void;
    onPlay?: () => void;
};

type PageState = 'preview' | 'opened';

function ReminderPushTitle({ onOpen, onPlay }: ReminderPushTitleProps) {
    const [pageState, setPageState] = useState<PageState>('preview');
    const [reminderRestored, setReminderRestored] = useState(false);

    const handleOpen = () => {
        onOpen?.();
        setPageState('opened');
    };

    const handleReminderAction = () => {
        setReminderRestored((restored) => !restored);
    };

    return (
        <>
            <Sticky side="top" disableBodyPadding>
                <CandidatePushNotificationPreview
                    appIconSrc="/api/v0/assets/by-global-id/gid_asset_f8db2583a67f41c6b3eec13081ad1697/content"
                    appName="ivi"
                    timeText="now"
                    title="You have 90 minutes tonight"
                    body="Finish the film — 1 h 12 min left"
                    openedText="Opened"
                    opened={pageState === 'opened'}
                    onOpen={handleOpen}
                />
            </Sticky>
            <PlayerAndActions
                pinned={false}
                statusBarLayout="compact"
                autoPlay={false}
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_a53b86adf274497c92031debfd868b97/content"
                progress={45}
                actions={[]}
                showBadge={false}
            />
            <SeriesMetadataAndCta
                layout="detail"
                title="Dune: Part Two"
                overline=""
                rating=""
                meta={['2024', 'Sci-fi', '2 h 46 min']}
                genres={[]}
                description=""
                ctaTitle="Continue"
                ctaSubtitle="1 h 12 min left"
                onPlay={onPlay}
            />
            {pageState === 'opened' && (
                <CellGroup spacingTop={4} spacingBottom={8}>
                    <Cell
                        title={reminderRestored ? 'Reminder set for tomorrow, 20:00' : 'Reminder dismissed'}
                        actionType="buttonRight"
                        buttonText={reminderRestored ? 'Cancel' : 'Undo'}
                        buttonStyle="secondaryOverlay"
                        onAction={handleReminderAction}
                    />
                </CellGroup>
            )}
            <Sticky side="bottom">
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export default ReminderPushTitle;
export { ReminderPushTitle };
