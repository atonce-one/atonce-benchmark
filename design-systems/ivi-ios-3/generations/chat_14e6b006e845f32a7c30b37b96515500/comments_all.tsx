import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Cell } from '@ds/components/Cell';
import { CandidateCommentThread } from './components/CandidateCommentThread';

/**
 * ## Page: All comments
 *
 * Full discussion for Shōgun S1E5: progress filter, then comment threads with reactions and replies.
 */
function CommentsAllScreen() {
    const [onlyMyProgress, setOnlyMyProgress] = useState(true);
    const openComposer = () => {
        window.location.hash = 'write_comment';
    };
    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showBackButton
                    onBackClick={() => {
                        window.location.hash = 'episode_discussion';
                    }}
                    showTitle
                    title="Comments"
                    showExtraButton
                    extraButtonIcon="sort"
                />
            </Sticky>

            <Section spacingTop={2} spacingBottom={4}>
                <Cell
                    title="Only up to my progress"
                    subtitle="Up to episode 5"
                    size="regular"
                    style="transparent"
                    actionType="switcher"
                    checked={onlyMyProgress}
                    onCheckedChange={setOnlyMyProgress}
                />
            </Section>

            <Section gap="Wide" spacingBottom={8}>
                <CandidateCommentThread
                    onReply={openComposer}
                    comment={{ id: 'mika', author: 'Mika R.', letter: 'M', episodeTag: 'Ep. 5', time: '2 h ago', text: 'Toranaga’s silence in that last scene said more than any speech.', likes: 124, dislikes: 3 }}
                    replies={[
                        { id: 'kenji', author: 'Kenji', letter: 'K', avatarColor: '#00a5ff', episodeTag: 'Ep. 5', time: '1 h ago', text: 'The music there was perfect.', likes: 18 },
                        { id: 'anna-reply', author: 'Anna Sol', letter: 'A', avatarColor: '#a869f0', episodeTag: 'Ep. 4', time: '40 min ago', text: 'Rewatched it twice.', likes: 7 },
                    ]}
                />
                <CandidateCommentThread
                    onReply={openComposer}
                    comment={{ id: 'dmitry', author: 'Dmitry K.', letter: 'D', avatarColor: '#f30745', episodeTag: 'Ep. 3', time: '5 h ago', text: 'Blackthorne finally starts to understand where he is.', likes: 86, dislikes: 1 }}
                    replies={[]}
                />
                <CandidateCommentThread
                    onReply={openComposer}
                    comment={{ id: 'anna', author: 'Anna Sol', letter: 'A', avatarColor: '#a869f0', episodeTag: 'Ep. 5', time: '3 h ago', text: 'Mariko is the heart of this season.', likes: 54 }}
                    replies={[]}
                />
                {!onlyMyProgress && (
                    <CandidateCommentThread
                        onReply={openComposer}
                        comment={{ id: 'lera', author: 'Lera V.', letter: 'L', avatarColor: '#a869f0', episodeTag: 'Ep. 7', time: '1 d ago', text: 'The ending of episode 7 changes everything about Mariko.', likes: 302, isSpoiler: true, spoilerLabel: 'Spoiler from episode 7' }}
                        replies={[]}
                        replyCount={5}
                    />
                )}
                {!onlyMyProgress && (
                    <CandidateCommentThread
                        onReply={openComposer}
                        comment={{ id: 'ivan', author: 'Ivan P.', letter: 'I', avatarColor: '#00a5ff', episodeTag: 'Ep. 8', time: '2 d ago', text: 'Episode 8 is where the whole season turns.', likes: 211, isSpoiler: true, spoilerLabel: 'Spoiler from episode 8' }}
                        replies={[]}
                    />
                )}
            </Section>
        </>
    );
}

export { CommentsAllScreen };
