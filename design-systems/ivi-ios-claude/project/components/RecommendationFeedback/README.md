Section. A «more like this?» question over the title artwork, with a negative and a positive reaction; not a cast shelf and not a poster grid.
A question over the title frame and two reactions. Do not confuse it with the similar-posters shelf SimilarContent.
Copy one of these:
- Unanswered — <RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" />.
- Positive selected — <RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" value="positive" />.
- Negative selected — <RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" value="negative" />.
- Saving — <RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" value="positive" inProgress />.
- Save error — <RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" value="negative" isValid={false} />.
- Disabled · no artwork — <RecommendationFeedback enabled={false} />.

## Use

`window.Ivi.RecommendationFeedback`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Unanswered
<RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" />

// Positive selected
<RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" value="positive" />

// Negative selected
<RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" value="negative" />

// Saving
(
            <RecommendationFeedback
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                value="positive"
                inProgress
            />
        )

// Save error
(
            <RecommendationFeedback
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                value="negative"
                isValid={false}
            />
        )

// Disabled · no artwork
<RecommendationFeedback title="История с очень длинным названием" enabled={false} />
```

## Props

```ts
type RecommendationFeedbackValue = 'positive' | 'negative';

type RecommendationFeedbackProps = {
    title?: Text;
    text?: Text;
    imageSrc?: ImagePath;
    value?: RecommendationFeedbackValue | null;
    onChange?: (value: RecommendationFeedbackValue) => void;
    inProgress?: boolean;
    isValid?: boolean;
    errorText?: Multiline;
    enabled?: boolean;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};
```
