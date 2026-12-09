import { useEffect, useState } from 'react';
import { Button } from './Button';
import { GradeIcon } from './GradeIcon';
import { Section } from './Section';
import type { Color, ComponentVariants, ImagePath, Multiline, PropMeta, Range, Text } from './types';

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

/**
 * Section. A «more like this?» question over the title artwork, with a negative and a positive reaction; not a cast shelf and not a poster grid.
 * A question over the title frame and two reactions. Do not confuse it with the similar-posters shelf SimilarContent.
 * Copy one of these:
 * - Unanswered — <RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" />.
 * - Positive selected — <RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" value="positive" />.
 * - Negative selected — <RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" value="negative" />.
 * - Saving — <RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" value="positive" inProgress />.
 * - Save error — <RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" value="negative" isValid={false} />.
 * - Disabled · no artwork — <RecommendationFeedback enabled={false} />.
 * @labels ivi, section
 */
const RecommendationFeedback = ({
    title = '13 клиническая',
    text = 'Хотите больше похожего на',
    imageSrc,
    value,
    onChange,
    inProgress = false,
    isValid = true,
    errorText = 'Не удалось сохранить ответ. Попробуйте ещё раз.',
    enabled = true,
    spacingTop = 0,
    spacingBottom = 10,
    sidePadding = 'None',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: RecommendationFeedbackProps) => {
    const [localValue, setLocalValue] = useState<RecommendationFeedbackValue | null>(null);
    const [failed, setFailed] = useState(false);
    useEffect(() => setFailed(false), [imageSrc]);
    const selected = value === undefined ? localValue : value;
    const choose = (next: RecommendationFeedbackValue) => {
        if (value === undefined) setLocalValue(next);
        onChange?.(next);
    };

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={className}
            ariaLabelledBy={ariaLabelledBy}
        >
            <div className="text-center font-sans text-text-base-primary" aria-busy={inProgress}>
                <div className="relative aspect-recommendation-feedback w-full overflow-hidden rounded-lg bg-surface-base-weak-plate">
                    {imageSrc && !failed ? (
                        <img
                            src={imageSrc}
                            alt={title}
                            loading="lazy"
                            decoding="async"
                            onError={() => setFailed(true)}
                            className="size-full object-cover"
                        />
                    ) : (
                        <span className="absolute inset-6 grid place-content-center text-title-s font-bold">{title}</span>
                    )}
                </div>
                <div className="relative -mt-8 flex justify-center gap-2" role="group" aria-label={`Больше похожего на ${title}`}>
                    <div className="w-recommendation-feedback-action">
                        <Button
                            style="lightBlur"
                            size={56}
                            fullWidth
                            rounding="pill"
                            iconMode={inProgress && selected === 'negative' ? 'onlyLoader' : 'onlyIcon'}
                            ariaLabel="Меньше похожего"
                            ariaPressed={selected === 'negative'}
                            disabled={!enabled || inProgress}
                            state={selected === 'negative' ? 'pressed' : 'idle'}
                            icon={<GradeIcon name="thumb_down_solid" size={32} />}
                            onClick={() => choose('negative')}
                        />
                    </div>
                    <div className="w-recommendation-feedback-action">
                        <Button
                            style="success"
                            size={56}
                            fullWidth
                            rounding="pill"
                            iconMode={inProgress && selected === 'positive' ? 'onlyLoader' : 'onlyIcon'}
                            ariaLabel="Больше похожего"
                            ariaPressed={selected === 'positive'}
                            disabled={!enabled || inProgress}
                            state={selected === 'positive' ? 'pressed' : 'idle'}
                            icon={<GradeIcon name="thumb_up_solid" size={32} />}
                            onClick={() => choose('positive')}
                        />
                    </div>
                </div>
                <div className="flex flex-col gap-1 px-4 pt-5 pb-0">
                    <p className="m-0 text-caption font-regular text-text-base-tertiary">{text}</p>
                    <h2 className="m-0 text-subtitle font-medium">{title.trimEnd().replace(/[?？]+$/, '')}?</h2>
                </div>
                {!isValid && (
                    <p className="px-3 text-caption font-regular text-text-error-primary" role="alert">
                        {errorText}
                    </p>
                )}
                <span className="sr-only" role="status">
                    {isValid && selected && !inProgress ? 'Ответ выбран' : ''}
                </span>
            </div>
        </Section>
    );
};

export const recommendationFeedbackMeta = {
    imageSrc: { hideable: true, label: 'Artwork' },
    errorText: { hideable: true },
    onChange: { hidden: true },
    value: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<RecommendationFeedbackProps>;

export const recommendationFeedbackVariants = [
    {
        name: 'Unanswered',
        element: <RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" />,
    },
    {
        name: 'Positive selected',
        element: <RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" value="positive" />,
    },
    {
        name: 'Negative selected',
        element: <RecommendationFeedback imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" value="negative" />,
    },
    {
        name: 'Saving',
        element: (
            <RecommendationFeedback
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                value="positive"
                inProgress
            />
        ),
    },
    {
        name: 'Save error',
        element: (
            <RecommendationFeedback
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                value="negative"
                isValid={false}
            />
        ),
    },
    { name: 'Disabled · no artwork', element: <RecommendationFeedback title="История с очень длинным названием" enabled={false} /> },
] satisfies ComponentVariants;

const PREVIEW_IMAGE = '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg';

const Preview = () => (
    <div className="flex flex-col gap-6 bg-surface-base-page p-6">
        <RecommendationFeedback imageSrc={PREVIEW_IMAGE} />
        <RecommendationFeedback imageSrc={PREVIEW_IMAGE} value="positive" />
        <RecommendationFeedback imageSrc={PREVIEW_IMAGE} value="negative" />
        <RecommendationFeedback imageSrc={PREVIEW_IMAGE} value="positive" inProgress />
        <RecommendationFeedback imageSrc={PREVIEW_IMAGE} value="negative" isValid={false} />
        <RecommendationFeedback title="История с очень длинным названием" enabled={false} />
    </div>
);

export { RecommendationFeedback };
export { Preview as RecommendationFeedbackPreview };
