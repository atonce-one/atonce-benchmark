import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { CheckOption } from '@ds/components/CheckOption';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { TextArea } from '@ds/components/TextArea';

type CancelReason =
    | 'too_expensive'
    | 'nothing_to_watch'
    | 'technical_issues'
    | 'watching_elsewhere'
    | 'other';

/**
 * ## Page: Reason for leaving
 *
 * The reason picker of the cancellation flow: one question, five answers with a single choice,
 * an optional comment for Other, and two pinned buttons.
 */
function ReasonPickerScreen() {
    const [reason, setReason] = useState<CancelReason | null>(null);
    const [comment, setComment] = useState('');

    const handleContinue = () => {
        if (!reason) return;
        sessionStorage.setItem('ivi_cancel_reason', reason);
        window.location.hash = 'retention_offer';
    };

    const handleCommentSubmit = (value: string) => {
        if (!value.trim()) return;
        handleContinue();
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    size="small"
                    showBackButton
                    backButtonText="Back"
                    showTitle={false}
                    showExtraButton={false}
                    showCloseButton={false}
                    onBackClick={() => {
                        window.location.hash = 'confirm_loss';
                    }}
                />
            </Sticky>

            <Section spacingTop={2} spacingBottom={6} gap="None">
                <BlockHeader
                    header="Why are you leaving?"
                    size="page"
                    composition="subheader"
                    subheader="Pick the main reason and we will suggest something that fits."
                />
            </Section>

            <Section spacingTop={0} spacingBottom={4} gap="Small">
                <CheckOption
                    label="Too expensive"
                    checked={reason === 'too_expensive'}
                    onChange={() => setReason('too_expensive')}
                />
                <CheckOption
                    label="Nothing to watch"
                    checked={reason === 'nothing_to_watch'}
                    onChange={() => setReason('nothing_to_watch')}
                />
                <CheckOption
                    label="Technical issues"
                    checked={reason === 'technical_issues'}
                    onChange={() => setReason('technical_issues')}
                />
                <CheckOption
                    label="Watching elsewhere"
                    checked={reason === 'watching_elsewhere'}
                    onChange={() => setReason('watching_elsewhere')}
                />
                <CheckOption
                    label="Other"
                    checked={reason === 'other'}
                    onChange={() => setReason('other')}
                />
            </Section>

            {reason === 'other' && (
                <Section spacingTop={0} spacingBottom={4} gap="None">
                    <TextArea
                        value={comment}
                        onChange={setComment}
                        placeholder="Tell us more, if you like"
                        ariaLabel="Tell us more, if you like"
                        hasCaption={false}
                        onSubmit={handleCommentSubmit}
                        submitAriaLabel="Send and continue"
                    />
                </Section>
            )}

            <Sticky side="bottom">
                <Section background="Primary" gap="Small" spacingTop={3} spacingBottom={2}>
                    <Button
                        label="Continue"
                        style="primary"
                        size={48}
                        fullWidth
                        disabled={reason === null}
                        onClick={handleContinue}
                    />
                    <Button
                        label="Keep subscription"
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        onClick={() => {
                            window.location.hash = 'my_subscription';
                        }}
                    />
                </Section>
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export { ReasonPickerScreen };
