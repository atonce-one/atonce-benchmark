import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { CheckOption } from '@ds/components/CheckOption';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { TextArea } from '@ds/components/TextArea';

type CancelReason =
    | 'too_expensive'
    | 'nothing_to_watch'
    | 'technical_issues'
    | 'watching_elsewhere'
    | 'other';

/**
 * ## Page: Cancellation reason
 *
 * Step 3 of the cancellation flow. One reason out of five, an optional comment for Other,
 * and the two actions pinned to the bottom. The space below the list stays empty.
 */
function ReasonPickerScreen() {
    const [reason, setReason] = useState<CancelReason | null>(null);
    const [comment, setComment] = useState('');

    const handleContinue = () => {
        if (reason === null) {
            return;
        }
        try {
            window.sessionStorage.setItem('ivi_cancel_reason', reason);
        } catch {
            // Storage can be unavailable; the next screen has its own fallback.
        }
        window.location.hash = 'retention_offer';
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showTitle={false}
                    showBackButton
                    backButtonText="Back"
                    onBackClick={() => {
                        window.location.hash = 'are_you_sure';
                    }}
                />
            </Sticky>

            <Section gap="None" spacingTop={2} spacingBottom={5}>
                <BlockHeader
                    header="Why are you leaving?"
                    subheader="Choose one reason, and we'll see what we can do."
                    size="page"
                    composition="subheader"
                    arrowMode="none"
                />
            </Section>

            <Section gap="Small" spacingBottom={3}>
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
                <Section gap="None" spacingBottom={4}>
                    <TextArea
                        placeholder="Tell us more (optional)"
                        ariaLabel="Tell us more (optional)"
                        submitAriaLabel="Continue with this comment"
                        hasCaption={false}
                        value={comment}
                        onChange={setComment}
                        onSubmit={handleContinue}
                    />
                </Section>
            )}

            <Sticky side="bottom">
                <Section background="Primary" gap="Small" spacingTop={3} spacingBottom={6}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Continue"
                        disabled={reason === null}
                        onClick={handleContinue}
                    />
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        label="Keep subscription"
                        onClick={() => {
                            window.location.hash = 'my_subscription';
                        }}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { ReasonPickerScreen };
