import { useState } from 'react';
import type { ReactNode } from 'react';
import { AdvantageIcon } from './AdvantageIcon';
import { Button } from './Button';
import { DefaultIcon } from './DefaultIcon';
import { PlayerIcon } from './PlayerIcon';
import { SymbolIcon } from './SymbolIcon';
import { TextBadge } from './TextBadge';
import type { ComponentVariants, Multiline, PropMeta, Text } from './types';

type ChapterCardType = 'normal' | 'error' | 'success';
type ChapterCardScreenSize = '<600' | '>600';

type ChapterCardProps = {
    title?: Text;
    description?: Multiline;
    duration?: Text;
    type?: ChapterCardType;
    status?: 'active' | 'inactive';
    screenSize?: ChapterCardScreenSize;
    playbackState?: 'idle' | 'play' | 'pause' | 'finished' | 'ad';
    subtitle?: Text;
    disabled?: boolean;
    state?: 'idle' | 'pressed';
    hasDescription?: boolean;
    hasRightSide?: boolean;
    rightSide?: ReactNode;
    actionType?: 'lock' | 'download' | 'play' | 'none';
    badgeText?: Text;
    onClick?: () => void;
    onAction?: () => void;
    className?: Text;
};

const ICON_TONE: Record<ChapterCardType, string> = {
    normal: 'text-text-base-primary',
    error: 'text-badge-hanoi',
    success: 'text-badge-beirut',
};

const TITLE_SIZE: Record<ChapterCardScreenSize, string> = {
    '<600': 'text-subtitle',
    '>600': 'text-body-l',
};

const BODY_SIZE: Record<ChapterCardScreenSize, string> = {
    '<600': 'text-body-l',
    '>600': 'text-body',
};

/**
 * Part, not a section. One audiobook or podcast chapter: playback state, a short description and a trailing action; not an episode download row.
 * Sits in a chapter list. Do not confuse it with EpisodeDownloadList.
 * Copy one of these:
 * - Active · locked — <ChapterCard />.
 * - Playing — <ChapterCard playbackState="play" actionType="play" />.
 * - Finished · inactive — <ChapterCard playbackState="finished" status="inactive" actionType="download" />.
 * - Download error — <ChapterCard type="error" />.
 * - Downloaded — <ChapterCard type="success" />.
 * - Coming soon badge — <ChapterCard actionType="none" />.
 * - Tablet — <ChapterCard screenSize=">600" />.
 * - Disabled — <ChapterCard disabled />.
 * @labels ivi, component
 */
const ChapterCard = ({
    title = 'Часть 1. Золотая молодёжь',
    description,
    duration = '12 минут',
    type = 'normal',
    status = 'active',
    screenSize = '<600',
    playbackState = 'idle',
    subtitle,
    disabled = false,
    state = 'idle',
    hasDescription = true,
    hasRightSide = true,
    rightSide,
    actionType = 'lock',
    badgeText,
    onClick,
    onAction,
    className = '',
}: ChapterCardProps) => {
    const playbackLabels = { idle: duration, play: 'Воспроизводится', pause: 'На паузе', finished: 'Просмотрено', ad: 'Воспроизведение после рекламы' };
    const label = subtitle ?? (type === 'error' ? 'Ошибка загрузки' : playbackLabels[playbackState]);
    const icon =
        type !== 'normal' ? <AdvantageIcon name="exclusive" size={16} color="currentColor" className={ICON_TONE[type]} />
        : actionType === 'play' ? <PlayerIcon name="play" size={16} />
        : actionType === 'none' ? null
        : <DefaultIcon name={actionType} size={20} color="currentColor" className={ICON_TONE[type]} />;
    const cardClass = [
        'chapter-card-pressable relative flex w-full flex-col gap-2 rounded-lg p-4 font-sans text-text-base-primary',
        status === 'active' && 'bg-surface-base-plate',
        disabled && 'chapter-card-disabled',
        state === 'pressed' && !disabled && 'scale-92',
        className,
    ]
        .filter(Boolean)
        .join(' ');
    const bodyText = `${BODY_SIZE[screenSize]} font-regular`;

    return (
        <article className={cardClass} aria-disabled={disabled || undefined}>
            {onClick && (
                <button
                    className="absolute inset-0 z-0 size-full cursor-pointer rounded-lg border-0 bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-base-primary disabled:cursor-default"
                    type="button"
                    onClick={onClick}
                    disabled={disabled}
                    aria-label={title}
                />
            )}
            <div className="flex items-start gap-6">
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className={`${TITLE_SIZE[screenSize]} font-medium wrap-anywhere`}>{title}</div>
                    <div className={`flex min-w-0 items-center gap-2 ${bodyText} ${type === 'error' ? 'text-badge-hanoi' : 'text-text-base-tertiary'}`}>
                        {playbackState === 'play' && type !== 'error' && (
                            <span aria-hidden="true">
                                <PlayerIcon name="play" size={12} />
                            </span>
                        )}
                        {playbackState === 'finished' && type !== 'error' && (
                            <span aria-hidden="true">
                                <SymbolIcon name="success" size={16} color="currentColor" />
                            </span>
                        )}
                        <span className="truncate">{label}</span>
                    </div>
                </div>
                {hasRightSide && (
                    <div className="relative z-1 flex flex-none items-start gap-2" inert={disabled ? true : undefined}>
                        {badgeText && (
                            <TextBadge variant="sofia" size="medium">
                                {badgeText}
                            </TextBadge>
                        )}
                        {rightSide !== undefined
                            ? rightSide
                            : icon &&
                              (onAction ? (
                                  <Button
                                      size={32}
                                      style="tertiary"
                                      assetOnly
                                      assetSize="medium"
                                      leftSide={icon}
                                      disabled={disabled}
                                      onClick={onAction}
                                      ariaLabel={
                                          type === 'error' ? 'Повторить загрузку'
                                          : type === 'success' ? 'Управлять загрузкой'
                                          : actionType === 'lock' ? 'Открыть доступ'
                                          : actionType === 'download' ? 'Скачать'
                                          : 'Воспроизвести'
                                      }
                                  />
                              ) : (
                                  <span className="inline-flex items-center justify-center" aria-hidden="true">
                                      {icon}
                                  </span>
                              ))}
                    </div>
                )}
            </div>
            {hasDescription && description && (
                <div className={`line-clamp-3 wrap-anywhere text-text-base-tertiary ${bodyText}`}>{description}</div>
            )}
        </article>
    );
};

export const chapterCardMeta = {
    hasDescription: { hidden: true },
    hasRightSide: { hidden: true },
    rightSide: { hidden: true },
    onClick: { hidden: true },
    onAction: { hidden: true },
    className: { hidden: true },
    description: { hideable: true },
    subtitle: { hideable: true },
    badgeText: { hideable: true, label: 'Badge' },
    duration: { hideable: true },
    actionType: { label: 'Action' },
    playbackState: { label: 'Playback' },
} satisfies PropMeta<ChapterCardProps>;

export const chapterCardVariants = [
    {
        name: 'Active · locked',
        element: (
            <ChapterCard description="Игорь Соколовский живёт без ограничений: клубы, деньги, чувство полной безнаказанности. Он не задумывается о последствиях и воспринимает всё как игру." />
        ),
    },
    { name: 'Playing', element: <ChapterCard title="Часть 2. Новая жизнь" playbackState="play" actionType="play" /> },
    { name: 'Finished · inactive', element: <ChapterCard title="Часть 2. Новая жизнь" playbackState="finished" status="inactive" actionType="download" /> },
    { name: 'Download error', element: <ChapterCard type="error" /> },
    { name: 'Downloaded', element: <ChapterCard type="success" /> },
    { name: 'Coming soon badge', element: <ChapterCard title="Скоро" badgeText="21 августа" actionType="none" /> },
    { name: 'Tablet', element: <ChapterCard screenSize=">600" description="Игорь Соколовский живёт без ограничений: клубы, деньги, чувство полной безнаказанности." /> },
    { name: 'Disabled', element: <ChapterCard disabled /> },
] satisfies ComponentVariants;

const PREVIEW_DESCRIPTION =
    'Игорь Соколовский живёт без ограничений: клубы, деньги, чувство полной безнаказанности. Он не задумывается о последствиях и воспринимает всё как игру.';
const TYPES = ['normal', 'error', 'success'] as const;
const SIZES = ['<600', '>600'] as const;
const STATUSES = ['active', 'inactive'] as const;

const PreviewHeading = ({ children }: { children: ReactNode }) => <h3 className="text-body-l font-medium text-text-base-secondary">{children}</h3>;

const PreviewSample = ({ label, previewCase, children }: { label: string; previewCase: string; children: ReactNode }) => (
    <section className="grid min-w-0 content-start gap-3" data-preview-case={previewCase}>
        <p className="text-caption font-regular wrap-anywhere text-text-base-tertiary">{label}</p>
        {children}
    </section>
);

const PREVIEW_GRID = 'grid items-start gap-6 tablet:grid-cols-2';

const Preview = () => {
    const [message, setMessage] = useState('');
    return (
        <div className="grid w-full gap-8 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <PreviewHeading>ChapterCard · App · все состояния телефона и планшета</PreviewHeading>
            {SIZES.flatMap((screenSize) =>
                STATUSES.map((status) => (
                    <section key={screenSize + status} className="grid gap-5">
                        <PreviewHeading>
                            screenSize={screenSize} · status={status}
                        </PreviewHeading>
                        {(['idle', 'pressed', 'disabled'] as const).map((interaction) => (
                            <div key={interaction} className={PREVIEW_GRID}>
                                {TYPES.map((type) => (
                                    <PreviewSample key={type} label={`${type} · ${interaction}`} previewCase={[screenSize, status, type, interaction].join('/')}>
                                        <ChapterCard
                                            type={type}
                                            status={status}
                                            screenSize={screenSize}
                                            description={PREVIEW_DESCRIPTION}
                                            state={interaction === 'pressed' ? 'pressed' : 'idle'}
                                            disabled={interaction === 'disabled'}
                                            onClick={() => setMessage('Открыта глава')}
                                            onAction={() => setMessage('Действие: ' + type)}
                                        />
                                    </PreviewSample>
                                ))}
                            </div>
                        ))}
                    </section>
                )),
            )}
            <PreviewHeading>Воспроизведение · все 5 вариантов</PreviewHeading>
            <div className={PREVIEW_GRID}>
                {(['idle', 'play', 'pause', 'finished', 'ad'] as const).map((playbackState) => (
                    <PreviewSample key={playbackState} label={playbackState} previewCase={'playback/' + playbackState}>
                        <ChapterCard playbackState={playbackState} title="Часть 2. Новая жизнь" actionType="play" />
                    </PreviewSample>
                ))}
            </div>
            <PreviewHeading>Правый слот и описание</PreviewHeading>
            <div className={PREVIEW_GRID}>
                {(['lock', 'download', 'play', 'none'] as const).map((actionType) => (
                    <PreviewSample key={actionType} label={`actionType=${actionType} · статичная иконка`} previewCase={'action/' + actionType}>
                        <ChapterCard actionType={actionType} />
                    </PreviewSample>
                ))}
                <PreviewSample label="TextBadge из DS" previewCase="optional/badge">
                    <ChapterCard title="Скоро" badgeText="21 августа" />
                </PreviewSample>
                <PreviewSample label="hasDescription=false" previewCase="optional/no-description">
                    <ChapterCard description={PREVIEW_DESCRIPTION} hasDescription={false} />
                </PreviewSample>
                <PreviewSample label="hasRightSide=false" previewCase="optional/no-right">
                    <ChapterCard description={PREVIEW_DESCRIPTION} hasRightSide={false} />
                </PreviewSample>
                <PreviewSample label="Свой правый слот · Button из DS" previewCase="optional/custom-right">
                    <ChapterCard
                        title="Аудиоверсия"
                        subtitle="Осталось 8 минут"
                        rightSide={<Button style="lightOverlay" size={32} onClick={() => setMessage('Продолжить')} label="Продолжить" />}
                    />
                </PreviewSample>
            </div>
            <p role="status" className="text-caption font-regular text-text-base-tertiary">
                {message || 'Кнопки и карточки можно нажимать.'}
            </p>
        </div>
    );
};

export { ChapterCard };
export { Preview as ChapterCardPreview };
