import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { CandidateFlowResultState } from './components/CandidateFlowResultState';

type CancelConfirmedProps = {
    onNavigate?: (pageId: string) => void;
    onKeepWatching?: () => void;
};

function CancelConfirmedScreen({ onNavigate, onKeepWatching }: CancelConfirmedProps) {
    const goToMySubscription = () => onNavigate?.('my_subscription');

    return (
        <>
            <Sticky side="top" disableBodyPadding stackChildren={false}>
                <Navbar surface="transparent"
                    showStatusBar
                    showBackButton={false}
                    showCloseButton
                    closeButtonPosition="right"
                    onCloseClick={goToMySubscription}
                />
            </Sticky>

            <CandidateFlowResultState
                tone="neutral"
                icon={<DefaultIcon name="clock" size={56} color="currentColor" />}
                title="Subscription cancelled"
                highlight="Access until 30 November"
                message="You can keep watching until then. Come back anytime: your history and recommendations will be waiting."
                primaryButtonText="Keep watching"
                onPrimaryClick={onKeepWatching}
                secondaryButtonText="Renew subscription"
                onSecondaryClick={goToMySubscription}
                spacingBottom={4}
            />

            <CellGroup density="subscription" sidePadding="Default" spacingTop={4} spacingBottom={8}>
                <Cell
                    title="Access until"
                    meta="30 November"
                    iconSize={20}
                    leftSide={<DefaultIcon name="clock" size={20} />}
                    actionType="empty"
                />
            </CellGroup>
        </>
    );
}

export { CancelConfirmedScreen };
