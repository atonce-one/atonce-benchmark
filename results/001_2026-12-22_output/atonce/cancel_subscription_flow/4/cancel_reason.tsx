import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { CheckOption } from '@ds/components/CheckOption';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { TextArea } from '@ds/components/TextArea';

type Reason = 'expensive' | 'nothing' | 'technical' | 'elsewhere' | 'other';

/**
 * ## Page: Reason for leaving
 *
 * The person picks the single main reason for leaving; "Other" reveals an optional comment.
 */
function CancelReasonScreen() {
    const [reason, setReason] = useState<Reason | null>('expensive');
    const [comment, setComment] = useState('');

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    size="small"
                    showBackButton
                    backButtonText="Back"
                    onBackClick={() => {
                        window.location.hash = 'what_you_lose';
                    }}
                />
            </Sticky>

            <Section spacingTop={2} spacingBottom={6}>
                <BlockHeader
                    header="Why are you leaving?"
                    subheader="Pick the main reason and we will suggest what might help."
                    size="page"
                    composition="subheader"
                    arrowMode="none"
                />
            </Section>

            <Section gap="Small" spacingBottom={4}>
                <CheckOption
                    label="Too expensive"
                    checked={reason === 'expensive'}
                    onChange={() => setReason('expensive')}
                />
                <CheckOption
                    label="Nothing to watch"
                    checked={reason === 'nothing'}
                    onChange={() => setReason('nothing')}
                />
                <CheckOption
                    label="Technical issues"
                    checked={reason === 'technical'}
                    onChange={() => setReason('technical')}
                />
                <CheckOption
                    label="Watching elsewhere"
                    checked={reason === 'elsewhere'}
                    onChange={() => setReason('elsewhere')}
                />
                <CheckOption
                    label="Other"
                    checked={reason === 'other'}
                    onChange={() => setReason('other')}
                />
            </Section>

            {reason === 'other' && (
                <Section spacingBottom={4}>
                    <TextArea
                        placeholder="Tell us more, if you like"
                        ariaLabel="Tell us more, if you like"
                        submitAriaLabel="Send comment"
                        hasCaption={false}
                        value={comment}
                        onChange={setComment}
                        onSubmit={() => {
                            window.location.hash = 'retention_offer';
                        }}
                    />
                </Section>
            )}

            <Sticky side="bottom">
                <Section background="Primary" gap="Small" spacingTop={3} spacingBottom={8}>
                    <Button
                        label="Continue"
                        style="primary"
                        size={48}
                        fullWidth
                        disabled={reason === null}
                        onClick={() => {
                            window.location.hash = 'retention_offer';
                        }}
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
            </Sticky>
        </>
    );
}

export { CancelReasonScreen };
