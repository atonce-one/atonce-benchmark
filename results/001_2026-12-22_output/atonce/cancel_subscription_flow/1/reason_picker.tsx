import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { CheckOption } from '@ds/components/CheckOption';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { TextArea } from '@ds/components/TextArea';

type Reason = 'too_expensive' | 'nothing_to_watch' | 'technical_issues' | 'watching_elsewhere' | 'other';

const REASON_KEY = 'ivi_cancel_reason';

/** The saved reason, or null when it is missing, unknown or unreadable. */
function readSavedReason(): Reason | null {
    try {
        const saved = window.sessionStorage.getItem(REASON_KEY);
        switch (saved) {
            case 'too_expensive':
            case 'nothing_to_watch':
            case 'technical_issues':
            case 'watching_elsewhere':
            case 'other':
                return saved;
            default:
                return null;
        }
    } catch {
        return null;
    }
}

/**
 * ## Page: Reason for leaving
 *
 * Step 3 of the cancellation flow: one question, five reasons, an optional comment for Other.
 */
function ReasonPickerScreen() {
    const [reason, setReason] = useState<Reason | null>(readSavedReason);
    const [comment, setComment] = useState('');

    const handleContinue = () => {
        if (!reason) return;
        try {
            window.sessionStorage.setItem(REASON_KEY, reason);
        } catch {
            // Storage is unavailable: the next screen falls back to its own default.
        }
        window.location.hash = 'retention_offer';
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
                    onBackClick={() => {
                        window.location.hash = 'are_you_sure';
                    }}
                />
            </Sticky>

            <Section gap="None" spacingTop={2} spacingBottom={5}>
                <BlockHeader
                    header="Why are you leaving?"
                    size="page"
                    composition="subheader"
                    subheader="We'll suggest something that fits."
                    arrowMode="none"
                />
            </Section>

            <Section gap="Small" spacingBottom={6}>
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
                <Section gap="Small" spacingBottom={6}>
                    <BlockHeader
                        header="Tell us more (optional)"
                        size="body-large-medium"
                        composition="plain"
                        arrowMode="none"
                    />
                    <TextArea
                        value={comment}
                        onChange={setComment}
                        placeholder="What could be better?"
                        ariaLabel="Tell us more (optional)"
                        submitAriaLabel="Continue"
                        hasCaption={false}
                        onSubmit={handleContinue}
                    />
                </Section>
            )}

            <Sticky side="bottom">
                <Section background="Primary" gap="Small" spacingTop={2} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Continue"
                        disabled={!reason}
                        onClick={handleContinue}
                    />
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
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

export { ReasonPickerScreen };
