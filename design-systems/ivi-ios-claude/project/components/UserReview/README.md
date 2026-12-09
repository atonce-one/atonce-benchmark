Part, not a section. One review card: author, quote or comment, date and a helpful vote; not a rating plate.
Do not replace it with the score square RatingPlate.
Copy one of these:
- Comment — <UserReview score="2k" />.
- Quote — <UserReview type="quote" />.
- Critique — <UserReview type="critique" score="2k" />.
- On moderation — <UserReview score="2k" hasStatus />.
- Liked — <UserReview score={43} defaultVote="like" />.
- Voting disabled — <UserReview score="2k" vote="dislike" enabled={false} />.

## Use

`window.Ivi.UserReview`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Comment
<UserReview author="Линус Торвальдс" date="9 апреля 2022" score="2k" />

// Quote
<UserReview type="quote" author="Линус Торвальдс" />

// Critique
<UserReview type="critique" author="Линус Торвальдс" date="9 апреля 2022" score="2k" />

// On moderation
<UserReview author="Линус Торвальдс" date="9 апреля 2022" score="2k" hasStatus />

// Liked
<UserReview author="Линус Торвальдс" date="9 апреля 2022" score={43} defaultVote="like" />

// Voting disabled
<UserReview author="Линус Торвальдс" date="9 апреля 2022" score="2k" vote="dislike" enabled={false} />
```

## Props

```ts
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
```
