import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { CheckOption } from '@ds/components/CheckOption';
import { Input } from '@ds/components/Input';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

type CancelReason =
    | 'too_expensive'
    | 'nothing_to_watch'
    | 'technical_issues'
    | 'watching_elsewhere'
    | 'other';

const saveReason = (reason: CancelReason) => {
    try {
        window.sessionStorage.setItem('cancel_reason', reason);
        window.sessionStorage.removeItem('retention_offer');
    } catch {
        // Storage is unavailable: the choice still lives in the page state.
    }
};

/**
 * ## Page: Reason for leaving
 *
 * Third step of the cancellation flow. One reason in a single tap, an optional comment for Other,
 * then the matching offer.
 */
function CancelReasonScreen() {
    const [reason, setReason] = useState<CancelReason | null>(null);
    const [comment, setComment] = useState('');

    // A tap on the row that is already checked keeps it checked.
    const chooseReason = (next: CancelReason) => {
        setReason(next);
        saveReason(next);
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showBackButton
                    backButtonStyle="default"
                    backButtonText="Back"
                    showTitle={false}
                    showExtraButton={false}
                    showCloseButton={false}
                    onBackClick={() => {
                        window.location.hash = 'retention_loss';
                    }}
                />
            </Sticky>

            <Section gap="Small" spacingTop={2} spacingBottom={4}>
                <BlockHeader
                    header="Why are you leaving?"
                    subheader="Pick one reason and we’ll suggest what may help."
                    size="page"
                    composition="subheader"
                    arrowMode="none"
                />
            </Section>

            <Section gap="Tight" spacingBottom={8}>
                <CheckOption
                    label="Too expensive"
                    checked={reason === 'too_expensive'}
                    onChange={() => chooseReason('too_expensive')}
                />
                <CheckOption
                    label="Nothing to watch"
                    checked={reason === 'nothing_to_watch'}
                    onChange={() => chooseReason('nothing_to_watch')}
                />
                <CheckOption
                    label="Technical issues"
                    checked={reason === 'technical_issues'}
                    onChange={() => chooseReason('technical_issues')}
                />
                <CheckOption
                    label="Watching elsewhere"
                    checked={reason === 'watching_elsewhere'}
                    onChange={() => chooseReason('watching_elsewhere')}
                />
                <CheckOption
                    label="Other"
                    checked={reason === 'other'}
                    onChange={() => chooseReason('other')}
                />
                {reason === 'other' && (
                    <Input
                        type="text"
                        placeholder="Tell us more, if you like"
                        ariaLabel="Tell us more, if you like"
                        value={comment}
                        onChange={setComment}
                        reaction="normal"
                        hasCaption={false}
                        hasLeftSide={false}
                        hasRightSide={false}
                    />
                )}
            </Section>

            <Sticky side="bottom">
                <Section background="Primary" gap="Tight" spacingTop={2} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        iconMode="noIcon"
                        label="Continue"
                        disabled={reason === null}
                        onClick={() => {
                            if (reason === null) return;
                            window.location.hash = 'retention_offer';
                        }}
                    />
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        iconMode="noIcon"
                        label="Keep my subscription"
                        onClick={() => {
                            window.location.hash = 'my_subscription';
                        }}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { CancelReasonScreen };
