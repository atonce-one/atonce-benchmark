import { useState } from 'react';
import { Button } from './Button';
import { GradeIcon } from './GradeIcon';
import { TextBadge } from './TextBadge';
import { runtimeVars } from './internal/runtime';
import type { ComponentVariants, DateString, ImagePath, Multiline, PropMeta, Text } from './types';

type ReviewVote = 'like' | 'dislike' | null;
type UserReviewType = 'quote' | 'comment' | 'critique';
type UserReviewState = 'idle' | 'hovered' | 'pressed';

type UserReviewImage = {
    id: Text;
    src: ImagePath;
    alt?: Text;
};

type UserReviewProps = {
    type?: UserReviewType;
    state?: UserReviewState;
    author?: Text;
    description?: Multiline;
    title?: Text;
    date?: DateString;
    hasDate?: boolean;
    hasQuotes?: boolean;
    hasScore?: boolean;
    hasStatus?: boolean;
    score?: number | string;
    moderationText?: Text;
    quoteImageSrc?: ImagePath;
    width?: number;
    className?: Text;
    onLike?: () => void;
    onDislike?: () => void;
    vote?: ReviewVote;
    defaultVote?: ReviewVote;
    onVoteChange?: (vote: ReviewVote) => void;
    enabled?: boolean;
    authorName?: Text;
    text?: Multiline;
    authorRole?: Text;
    rating?: number;
    statusText?: Text;
    itemTitle?: Text;
    avatarUrl?: ImagePath;
    images?: UserReviewImage[];
};

const TYPE_CLASS: Record<UserReviewType, string> = {
    quote: 'min-h-user-review-quote-min pb-5',
    comment: 'min-h-user-review-min',
    critique: 'min-h-user-review-min',
};

const TYPE_WIDTH_CLASS: Record<UserReviewType, string> = {
    quote: 'w-user-review-quote',
    comment: 'w-user-review-comment',
    critique: 'w-user-review-critique',
};

const STATE_CLASS: Record<UserReviewState, string> = {
    idle: 'hover:scale-102 hover:bg-surface-base-selected',
    hovered: 'scale-102 bg-surface-base-selected',
    pressed: 'bg-surface-base-plate',
};

const FOOTER_CLASS = 'relative z-1 mt-auto flex items-center justify-between gap-2';
const AUTHOR_CLASS = 'min-w-0 flex-1 truncate text-caption font-medium text-text-base-tertiary';

/**
 * Part, not a section. One review card: author, quote or comment, date and a helpful vote; not a rating plate.
 * Do not replace it with the score square RatingPlate.
 * Copy one of these:
 * - Comment — <UserReview score="2k" />.
 * - Quote — <UserReview type="quote" />.
 * - Critique — <UserReview type="critique" score="2k" />.
 * - On moderation — <UserReview score="2k" hasStatus />.
 * - Liked — <UserReview score={43} defaultVote="like" />.
 * - Voting disabled — <UserReview score="2k" vote="dislike" enabled={false} />.
 * @labels ivi, component
 */
const UserReview = ({
    type = 'comment',
    state = 'idle',
    author,
    authorName,
    description,
    text,
    title = 'Мое мнение',
    date = '',
    hasDate = true,
    hasQuotes = true,
    hasScore = true,
    hasStatus = false,
    score = 0,
    moderationText = 'на модерации',
    quoteImageSrc = '/asset-manager/ivi/ios/files/images/quotes.svg',
    width,
    className = '',
    onLike,
    onDislike,
    vote,
    defaultVote = null,
    onVoteChange,
    enabled = true,
}: UserReviewProps) => {
    const [localVote, setLocalVote] = useState<ReviewVote>(defaultVote);
    const currentVote = vote === undefined ? localVote : vote;
    const chooseVote = (reaction: Exclude<ReviewVote, null>) => {
        if (!enabled) return;
        const nextVote = currentVote === reaction ? null : reaction;
        if (vote === undefined) setLocalVote(nextVote);
        onVoteChange?.(nextVote);
        if (reaction === 'like') onLike?.();
        else onDislike?.();
    };
    const displayAuthor = author ?? authorName ?? 'Линус Торвальдс';
    const displayDescription = description ?? text ?? 'Компьютер как кондиционер — становится бесполезным, когда вы открываете Windows';
    const numericScore = typeof score === 'number' ? score : Number(score);
    const scoreLabel =
        Number.isFinite(numericScore) && String(numericScore) === String(score).trim()
            ? new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(numericScore).toLowerCase()
            : String(score);

    return (
        <div
            className={[
                'relative box-border flex max-w-full shrink-0 flex-col gap-2 overflow-hidden rounded-lg bg-surface-base-plate p-5 pb-4 font-sans text-text-base-primary transition duration-150 active:scale-100 active:bg-surface-base-plate motion-reduce:transition-none',
                TYPE_CLASS[type],
                width !== undefined ? 'w-runtime' : TYPE_WIDTH_CLASS[type],
                STATE_CLASS[state],
                className,
            ].join(' ')}
            style={runtimeVars({ width })}
        >
            {type !== 'quote' && (
                <div className="flex min-h-5 items-center gap-6">
                    <span className={AUTHOR_CLASS} title={displayAuthor}>
                        {displayAuthor}
                    </span>
                    {hasStatus && <TextBadge variant="hanoi" size="medium" rounding="square" paddingX="narrow" className="shrink-0" label={moderationText} />}
                </div>
            )}
            {type === 'critique' && (
                <h3 className="m-0 truncate text-subtitle font-bold text-text-base-primary" title={title}>
                    {title}
                </h3>
            )}
            <p className="m-0 line-clamp-4 text-body font-regular wrap-anywhere text-text-base-primary">{displayDescription}</p>
            {type === 'quote' ? (
                <>
                    <div className={`${FOOTER_CLASS} min-h-4 pt-4 pr-16`}>
                        <span className={AUTHOR_CLASS} title={displayAuthor}>
                            {displayAuthor}
                        </span>
                    </div>
                    {hasQuotes && (
                        <img
                            src={quoteImageSrc}
                            className="pointer-events-none absolute -right-2 -bottom-4 size-user-review-quotes rotate-180"
                            alt=""
                            aria-hidden="true"
                        />
                    )}
                </>
            ) : (
                <div className={`${FOOTER_CLASS} min-h-6 pt-2`}>
                    {hasDate && date && (
                        <span className="min-w-0 truncate text-caption font-regular text-text-base-tertiary" title={date}>
                            {date}
                        </span>
                    )}
                    {hasScore && (
                        <div className="ml-auto flex shrink-0 items-center gap-1">
                            <Button
                                style="tertiarySubtle"
                                size={24}
                                iconMode="onlyIcon"
                                paddingX="empty"
                                ariaLabel="Полезный отзыв"
                                ariaPressed={currentVote === 'like'}
                                disabled={!enabled}
                                onClick={() => chooseVote('like')}
                                icon={
                                    <GradeIcon
                                        name={currentVote === 'like' ? 'thumb_up_solid' : 'thumb_up'}
                                        size={16}
                                        className={currentVote === 'like' ? 'opacity-100' : 'opacity-56'}
                                    />
                                }
                            />
                            <span className="text-body font-bold whitespace-nowrap text-text-success-primary" title={String(score)}>
                                {scoreLabel}
                            </span>
                            <Button
                                style="tertiarySubtle"
                                size={24}
                                iconMode="onlyIcon"
                                paddingX="empty"
                                ariaLabel="Неполезный отзыв"
                                ariaPressed={currentVote === 'dislike'}
                                disabled={!enabled}
                                onClick={() => chooseVote('dislike')}
                                icon={
                                    <GradeIcon
                                        name={currentVote === 'dislike' ? 'thumb_down_solid' : 'thumb_down'}
                                        size={16}
                                        className={currentVote === 'dislike' ? 'opacity-100' : 'opacity-56'}
                                    />
                                }
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export const userReviewMeta = {
    state: { hidden: true },
    width: { hidden: true },
    className: { hidden: true },
    onLike: { hidden: true },
    onDislike: { hidden: true },
    vote: { hidden: true },
    defaultVote: { hidden: true },
    onVoteChange: { hidden: true },
    authorName: { hidden: true },
    text: { hidden: true },
    authorRole: { hidden: true },
    rating: { hidden: true },
    statusText: { hidden: true },
    itemTitle: { hidden: true },
    avatarUrl: { hidden: true },
    images: { hidden: true },
    date: { hideable: true },
    title: { hideable: true },
    quoteImageSrc: { hideable: true, label: 'Quote mark' },
    moderationText: { hideable: true },
    hasDate: { hidden: true },
    hasQuotes: { hidden: true },
    hasScore: { hidden: true },
    hasStatus: { hidden: true },
} satisfies PropMeta<UserReviewProps>;

export const userReviewVariants = [
    { name: 'Comment', element: <UserReview author="Линус Торвальдс" date="9 апреля 2022" score="2k" /> },
    { name: 'Quote', element: <UserReview type="quote" author="Линус Торвальдс" /> },
    { name: 'Critique', element: <UserReview type="critique" author="Линус Торвальдс" date="9 апреля 2022" score="2k" /> },
    { name: 'On moderation', element: <UserReview author="Линус Торвальдс" date="9 апреля 2022" score="2k" hasStatus /> },
    { name: 'Liked', element: <UserReview author="Линус Торвальдс" date="9 апреля 2022" score={43} defaultVote="like" /> },
    { name: 'Voting disabled', element: <UserReview author="Линус Торвальдс" date="9 апреля 2022" score="2k" vote="dislike" enabled={false} /> },
] satisfies ComponentVariants;

const PREVIEW_SAMPLE = { author: 'Линус Торвальдс', date: '9 апреля 2022', score: '2k' };

const Preview = () => {
    const [vote, setVote] = useState<ReviewVote>(null);
    const label = 'text-callout leading-preview-label font-medium text-text-base-tertiary';
    const row = 'flex flex-wrap items-start gap-6';
    return (
        <div className="flex flex-col gap-6 bg-surface-base-page p-6 font-sans">
            <div className={label}>Types</div>
            <div className={row}>
                <UserReview {...PREVIEW_SAMPLE} type="quote" />
                <UserReview {...PREVIEW_SAMPLE} type="comment" />
                <UserReview {...PREVIEW_SAMPLE} type="critique" />
            </div>
            <div className={label}>Options</div>
            <div className={row}>
                <UserReview {...PREVIEW_SAMPLE} type="quote" hasQuotes={false} />
                <UserReview {...PREVIEW_SAMPLE} hasDate={false} />
                <UserReview {...PREVIEW_SAMPLE} hasScore={false} />
                <UserReview {...PREVIEW_SAMPLE} hasStatus />
            </div>
            <div className={label}>States</div>
            <div className={row}>
                <UserReview {...PREVIEW_SAMPLE} state="idle" />
                <UserReview {...PREVIEW_SAMPLE} state="hovered" />
                <UserReview {...PREVIEW_SAMPLE} state="pressed" />
            </div>
            <div className={label}>Voting</div>
            <div className={row}>
                <UserReview
                    {...PREVIEW_SAMPLE}
                    vote={vote}
                    onVoteChange={setVote}
                    score={String(42 + (vote === 'like' ? 1 : vote === 'dislike' ? -1 : 0))}
                />
                <UserReview {...PREVIEW_SAMPLE} defaultVote="like" />
                <UserReview {...PREVIEW_SAMPLE} vote="dislike" enabled={false} />
            </div>
            <div role="status" className={label}>
                {vote === 'like' ? 'Полезно' : vote === 'dislike' ? 'Неполезно' : 'Оценка не выбрана'}
            </div>
        </div>
    );
};

export { UserReview };
export { Preview as UserReviewPreview };
