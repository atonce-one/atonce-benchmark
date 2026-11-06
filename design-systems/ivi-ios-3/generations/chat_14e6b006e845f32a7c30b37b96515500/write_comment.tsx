import React, { useState } from 'react';
import { Sheet } from '@ds/components/Sheet';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Cell } from '@ds/components/Cell';
import { TextArea } from '@ds/components/TextArea';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Write a comment
 *
 * Composer sheet for Shōgun S1 · E5: episode tag, spoiler switch, growing field with send.
 */
function WriteCommentScreen() {
    const [text, setText] = useState('');
    const [spoiler, setSpoiler] = useState(false);

    const handleSubmit = (value: string) => {
        if (!value.trim()) return;
        setText('');
    };

    return (
        <>
            <Sheet>
                <Section background="Transparent" sidePadding="Default" spacingTop={0} spacingBottom={2} gap="Small">
                <BlockHeader size="section" header="New comment" />
                <Cell
                    size="regular"
                    style="primary"
                    title="Episode"
                    meta="S1 · E5"
                    actionType="shevron"
                    onAction={() => {}}
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Mark as spoiler"
                    subtitle={spoiler ? 'Blurred for viewers before episode 5' : undefined}
                    actionType="switcher"
                    checked={spoiler}
                    onCheckedChange={setSpoiler}
                />
                <TextArea
                    value={text}
                    onChange={setText}
                    placeholder="Share your thoughts about the episode"
                    onSubmit={handleSubmit}
                    submitAriaLabel="Send comment"
                    ariaLabel="Comment"
                />
                </Section>
            </Sheet>
            <Sticky side="bottom">
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export { WriteCommentScreen };
