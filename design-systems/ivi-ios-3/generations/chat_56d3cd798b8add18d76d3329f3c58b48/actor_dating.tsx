import React, { useRef, useState } from 'react';
import type { PointerEvent, TransitionEvent } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Button } from '@ds/components/Button';
import { GradeIcon } from '@ds/components/GradeIcon';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { runtimeVars } from '@ds/components/internal/runtime';
import type { ImagePath, Text } from '@ds/components/types';

type SwipeDirection = 'like' | 'skip';

type SwipeProfile = {
    id: Text;
    name: Text;
    age: number;
    caption: Text;
    imageSrc: ImagePath;
    isMatch?: boolean;
};

type SwipeProfileDeckProps = {
    profiles?: SwipeProfile[];
    onLike?: (id: Text) => void;
    onSkip?: (id: Text) => void;
    onMatch?: (id: Text) => void;
    onRestart?: () => void;
    emptyText?: Text;
    restartLabel?: Text;
    likeLabel?: Text;
    skipLabel?: Text;
    matchTitle?: Text;
    matchText?: Text;
    matchContinueLabel?: Text;
    cardHeight?: number;
    spacingTop?: number;
    spacingBottom?: number;
};

/** Horizontal distance (px) after which a released card flies away. */
const SWIPE_THRESHOLD = 96;
/** Distance a card travels when it leaves the deck. */
const FLY_DISTANCE = 640;

const STAMP_CLASS: Record<SwipeDirection, string> = {
    like: 'left-4 -rotate-12 border-border-success-primary text-text-success-primary',
    skip: 'right-4 rotate-12 border-border-error-primary text-text-error-primary',
};

const defaultProfiles: SwipeProfile[] = [
    {
        id: 'zoey',
        name: 'Зои Дойч',
        age: 30,
        caption: 'Комедия и мелодрама · ищет партнёра по сцене',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_a24c45203dfc45e2a687aa8a2ffc9937/content',
        isMatch: true,
    },
    {
        id: 'brad',
        name: 'Брэд Питт',
        age: 61,
        caption: 'Драма, вестерн, криминал',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b91948ed072743e08c211c710f6ccb55/content',
    },
    {
        id: 'julia',
        name: 'Джулия Дойл',
        age: 34,
        caption: 'Исторические сериалы и фэнтези',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_3e251a252008476db954c60025574166/content',
        isMatch: true,
    },
    {
        id: 'christoph',
        name: 'Кристоф Вальц',
        age: 68,
        caption: 'Злодеи с безупречными манерами',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d7efe509350a4ac893950a9a560f44b5/content',
    },
];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Tinder-like deck of actor profiles (local fixed copy of CandidateSwipeProfileDeck). */
const CandidateSwipeProfileDeck = ({
    profiles = defaultProfiles,
    onLike,
    onSkip,
    onMatch,
    onRestart,
    emptyText = 'Анкеты закончились — начните заново, чтобы посмотреть их ещё раз.',
    restartLabel = 'Начать заново',
    likeLabel = 'Нравится',
    skipLabel = 'Нет',
    matchTitle = 'Это мэтч',
    matchText = 'Вы понравились друг другу',
    matchContinueLabel = 'Продолжить',
    cardHeight = 480,
    spacingTop = 2,
    spacingBottom = 6,
}: SwipeProfileDeckProps) => {
    const [index, setIndex] = useState(0);
    const [dragX, setDragX] = useState(0);
    const [dragging, setDragging] = useState(false);
    const [leaving, setLeaving] = useState<SwipeDirection | null>(null);
    const [match, setMatch] = useState<SwipeProfile | null>(null);
    const startX = useRef(0);
    const finished = useRef(false);

    const current = profiles[index];
    const next = profiles[index + 1];
    const isEmpty = !current;

    const commit = (direction: SwipeDirection) => {
        if (!current || leaving) return;
        finished.current = false;
        setDragging(false);
        setLeaving(direction);
        setDragX(direction === 'like' ? FLY_DISTANCE : -FLY_DISTANCE);
    };

    const finishLeave = () => {
        if (!current || !leaving || finished.current) return;
        finished.current = true;
        if (leaving === 'like') {
            onLike?.(current.id);
            if (current.isMatch) {
                onMatch?.(current.id);
                setMatch(current);
            }
        } else {
            onSkip?.(current.id);
        }
        setLeaving(null);
        setDragX(0);
        setIndex((value) => value + 1);
    };

    const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget) finishLeave();
    };

    const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
        if (leaving) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        startX.current = event.clientX - dragX;
        setDragging(true);
    };

    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
        if (!dragging) return;
        setDragX(event.clientX - startX.current);
    };

    const handlePointerEnd = () => {
        if (!dragging) return;
        setDragging(false);
        if (dragX > SWIPE_THRESHOLD) commit('like');
        else if (dragX < -SWIPE_THRESHOLD) commit('skip');
        else setDragX(0);
    };

    const restart = () => {
        setIndex(0);
        setDragX(0);
        setLeaving(null);
        setMatch(null);
        onRestart?.();
    };

    const rotate = leaving ? (leaving === 'like' ? 24 : -24) : clamp(dragX / 18, -16, 16);
    const likeShare = leaving === 'like' ? 1 : leaving === 'skip' ? 0 : clamp(dragX / SWIPE_THRESHOLD, 0, 1);
    const skipShare = leaving === 'skip' ? 1 : leaving === 'like' ? 0 : clamp(-dragX / SWIPE_THRESHOLD, 0, 1);

    return (
        <Section spacingTop={spacingTop as 2} spacingBottom={spacingBottom as 6} sidePadding="Default" background="Transparent" gap="Wide">
            <div className="relative w-full h-runtime font-sans" style={runtimeVars({ height: cardHeight })}>
                {isEmpty ? (
                    <div className="flex size-full flex-col items-center justify-center gap-5 rounded-lg bg-surface-base-weak-plate px-6 text-center">
                        <GradeIcon name="heart" size={56} className="text-icon-base-tertiary" />
                        <p className="text-body-l font-regular text-text-base-secondary">{emptyText}</p>
                        <Button style="primary" size={48} label={restartLabel} onClick={restart} />
                    </div>
                ) : (
                    <>
                        {next && (
                            <div
                                key={next.id}
                                className="absolute inset-0 overflow-hidden rounded-lg bg-surface-base-weak-elevated"
                                style={{ transform: 'translateY(14px) scale(0.95)', transformOrigin: 'center bottom', opacity: 0.72 }}
                                aria-hidden="true"
                            >
                                <img src={next.imageSrc} alt="" draggable={false} className="size-full object-cover" />
                            </div>
                        )}
                        <div
                            key={current.id}
                            role="group"
                            aria-roledescription="анкета"
                            aria-label={`${current.name}, ${current.age}`}
                            className="absolute inset-0 z-10 cursor-grab touch-pan-y select-none overflow-hidden rounded-lg bg-surface-base-weak-elevated tap-highlight-transparent active:cursor-grabbing"
                            style={{
                                transform: `translateX(${dragX}px) rotate(${rotate}deg)`,
                                transformOrigin: 'center bottom',
                                transition: dragging ? 'none' : 'transform 300ms ease-out',
                            }}
                            onPointerDown={handlePointerDown}
                            onPointerMove={handlePointerMove}
                            onPointerUp={handlePointerEnd}
                            onPointerCancel={handlePointerEnd}
                            onTransitionEnd={handleTransitionEnd}
                        >
                            <img
                                src={current.imageSrc}
                                alt={current.name}
                                draggable={false}
                                className="pointer-events-none absolute inset-0 size-full object-cover"
                            />
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-scrim-base-strong to-transparent" />
                            <span
                                className={`pointer-events-none absolute top-6 rounded-md border-2 px-3 py-1 text-title-s font-bold ${STAMP_CLASS.like}`}
                                style={{ opacity: likeShare }}
                                aria-hidden="true"
                            >
                                {likeLabel}
                            </span>
                            <span
                                className={`pointer-events-none absolute top-6 rounded-md border-2 px-3 py-1 text-title-s font-bold ${STAMP_CLASS.skip}`}
                                style={{ opacity: skipShare }}
                                aria-hidden="true"
                            >
                                {skipLabel}
                            </span>
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5">
                                <span className="text-title-m font-bold text-text-base-primary">
                                    {current.name}, {current.age}
                                </span>
                                <span className="truncate text-body font-regular text-text-base-secondary">{current.caption}</span>
                            </div>
                        </div>
                    </>
                )}
                {match && (
                    <div className="absolute inset-0 z-20 flex items-center justify-center rounded-lg bg-scrim-base-soft px-6">
                        <div
                            role="dialog"
                            aria-label={matchTitle}
                            className="flex w-full flex-col items-center gap-4 rounded-lg border border-border-overlay-subtle bg-surface-base-modal p-6 text-center"
                        >
                            <img src={match.imageSrc} alt="" className="size-20 rounded-full object-cover" />
                            <div className="flex flex-col gap-1">
                                <span className="text-title-s font-bold text-text-brand-primary">{matchTitle}</span>
                                <span className="text-body font-regular text-text-base-secondary">
                                    {matchText} — {match.name}
                                </span>
                            </div>
                            <Button style="primary" size={48} fullWidth label={matchContinueLabel} onClick={() => setMatch(null)} />
                        </div>
                    </div>
                )}
            </div>
            {!isEmpty && (
                <div className="flex items-start justify-center gap-10 font-sans">
                    <div className="flex flex-col items-center gap-2">
                        <Button
                            style="secondaryOverlay"
                            size={64}
                            rounding="pill"
                            iconMode="onlyIcon"
                            assetSize="xlarge"
                            leftSide={<SymbolIcon name="close" size={32} color="currentColor" />}
                            ariaLabel={skipLabel}
                            disabled={Boolean(leaving)}
                            onClick={() => commit('skip')}
                        />
                        <span className="text-caption font-medium text-text-base-tertiary">{skipLabel}</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <Button
                            style="primary"
                            size={64}
                            rounding="pill"
                            iconMode="onlyIcon"
                            assetSize="xlarge"
                            leftSide={<GradeIcon name="heart_solid" size={32} className="text-icon-base-primary" />}
                            ariaLabel={likeLabel}
                            disabled={Boolean(leaving)}
                            onClick={() => commit('like')}
                        />
                        <span className="text-caption font-medium text-text-base-tertiary">{likeLabel}</span>
                    </div>
                </div>
            )}
        </Section>
    );
};

/**
 * ## Page: Знакомства актёров
 *
 * Колода анкет актёров: свайп вправо или «Нравится» — лайк, влево или «Нет» — пропуск.
 * Взаимный лайк показывает плашку «Это мэтч!», в конце — пустое состояние с «Начать заново».
 */
function ActorDatingScreen() {
    const [likedIds, setLikedIds] = useState<string[]>([]);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showBackButton={false}
                    showTitle
                    title="Знакомства"
                    showExtraButton
                    extraButtonIcon="filter"
                />
            </Sticky>
            <CandidateSwipeProfileDeck
                onLike={(id) => setLikedIds((ids) => [...ids, id])}
                onRestart={() => setLikedIds([])}
                likeLabel="Нравится"
                skipLabel="Нет"
                matchTitle="Это мэтч!"
                matchText="Вы понравились друг другу"
                matchContinueLabel="Продолжить"
                emptyText="Анкеты закончились — начните заново, чтобы посмотреть их ещё раз."
                restartLabel="Начать заново"
                cardHeight={480}
                spacingTop={2}
                spacingBottom={6}
            />
            <Sticky side="bottom">
                <TabBarApp activeIndex={1} />
            </Sticky>
        </>
    );
}

export default ActorDatingScreen;
export { ActorDatingScreen };
