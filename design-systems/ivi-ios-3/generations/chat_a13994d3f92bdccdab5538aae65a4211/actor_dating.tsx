import React, { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Button } from '@ds/components/Button';
import { GradeIcon } from '@ds/components/GradeIcon';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { runtimeVars } from '@ds/components/internal/runtime';

type Profile = {
    id: string;
    imageSrc?: string;
    name: string;
    age?: number;
    facts?: string[];
    isMatch?: boolean;
};

type SwipeDirection = 'like' | 'skip';

const SWIPE_THRESHOLD = 96;
const EXIT_DISTANCE = 640;
const EXIT_DURATION = 220;

const backCardClass: Record<number, string> = {
    1: 'scale-95 translate-y-3 opacity-72',
    2: 'scale-90 translate-y-6 opacity-40',
};

const PROFILES: Profile[] = [
    {
        id: 'kim',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_02da57fdf81b4bdb8f4e47ad57b5e5a1/content',
        name: 'Ким Сун Ён',
        age: 28,
        facts: ['Сыграла в 12 фильмах', 'Москва'],
    },
    {
        id: 'michael',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b07ac8b2183d4b0bbb4087e5cccc0fca/content',
        name: 'Майкл Бирн',
        age: 35,
        facts: ['Сыграл в 18 фильмах', 'Санкт-Петербург'],
        isMatch: true,
    },
    {
        id: 'maanasa',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d41e821e2ac24b35beef40d0705d8780/content',
        name: 'Маанаса Чаудхари',
        age: 26,
        facts: ['Сыграла в 7 фильмах', 'Казань'],
    },
    {
        id: 'stephen',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_0c2e53eabfd444328dca7e9bfcfb3ad4/content',
        name: 'Стивен Калин',
        age: 31,
        facts: ['Сыграл в 9 фильмах', 'Москва'],
        isMatch: true,
    },
];

/** In-flow 3:4 spacer: gives the absolutely positioned cards a real height. */
const RatioSpacer = () => (
    <svg aria-hidden="true" viewBox="0 0 3 4" className="pointer-events-none invisible block h-auto w-full" />
);

const ProfilePhoto = ({ profile }: { profile: Profile }) => {
    const [failed, setFailed] = useState(false);
    useEffect(() => setFailed(false), [profile.imageSrc]);
    return profile.imageSrc && !failed ? (
        <img
            src={profile.imageSrc}
            alt={profile.name}
            draggable={false}
            decoding="async"
            onError={() => setFailed(true)}
            className="pointer-events-none size-full select-none object-cover"
        />
    ) : (
        <span className="grid size-full place-content-center bg-surface-base-weak-elevated text-title-s font-bold text-text-base-tertiary">
            {profile.name.slice(0, 1)}
        </span>
    );
};

const ProfileCaption = ({ profile }: { profile: Profile }) => (
    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-linear-to-t from-scrim-base-strong to-transparent px-4 pt-16 pb-5">
        <h3 className="m-0 text-title-s font-bold text-text-base-primary">
            {profile.name}
            {profile.age !== undefined && <span className="font-regular">, {profile.age}</span>}
        </h3>
        {profile.facts && profile.facts.length > 0 && (
            <p className="m-0 truncate text-callout font-regular text-text-base-secondary">{profile.facts.join(' · ')}</p>
        )}
    </div>
);

function ActorDatingScreen() {
    const profiles = PROFILES;
    const [liked, setLiked] = useState<string[]>([]);
    const [skipped, setSkipped] = useState<string[]>([]);
    const [index, setIndex] = useState(0);
    const [dragX, setDragX] = useState(0);
    const [dragging, setDragging] = useState(false);
    const [exiting, setExiting] = useState<SwipeDirection | null>(null);
    const [match, setMatch] = useState<Profile | null>(null);
    const startX = useRef(0);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(
        () => () => {
            if (timer.current) clearTimeout(timer.current);
        },
        [],
    );

    const current = profiles[index];
    const visible = profiles.slice(index, index + 3);

    const commit = (direction: SwipeDirection) => {
        if (!current || exiting) return;
        const decided = current;
        setExiting(direction);
        setDragging(false);
        setDragX(direction === 'like' ? EXIT_DISTANCE : -EXIT_DISTANCE);
        timer.current = setTimeout(() => {
            if (direction === 'like') {
                setLiked((prev) => [...prev, decided.id]);
                if (decided.isMatch) setMatch(decided);
            } else {
                setSkipped((prev) => [...prev, decided.id]);
            }
            setIndex((value) => value + 1);
            setDragX(0);
            setExiting(null);
        }, EXIT_DURATION);
    };

    const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (exiting) return;
        startX.current = event.clientX;
        setDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (!dragging) return;
        setDragX(event.clientX - startX.current);
    };

    const handlePointerUp = () => {
        if (!dragging) return;
        setDragging(false);
        if (dragX > SWIPE_THRESHOLD) commit('like');
        else if (dragX < -SWIPE_THRESHOLD) commit('skip');
        else setDragX(0);
    };

    const restart = () => {
        setIndex(0);
        setMatch(null);
        setLiked([]);
        setSkipped([]);
    };

    const rotate = Math.max(-18, Math.min(18, dragX / 18));
    const likeOpacity = Math.max(0, Math.min(1, dragX / SWIPE_THRESHOLD));
    const skipOpacity = Math.max(0, Math.min(1, -dragX / SWIPE_THRESHOLD));
    const emptyText = liked.length + skipped.length > 0 ? 'Анкеты закончились — загляните позже' : 'Анкет пока нет';

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showTitle showBackButton={false} title="Знакомства" surface="opaque" />
            </Sticky>
            <Section spacingTop={2} spacingBottom={6}>
                <div className="flex flex-col gap-6 font-sans text-text-base-primary">
                    {match ? (
                        <div className="flex flex-col items-center gap-5 text-center" role="status">
                            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-surface-base-weak-plate">
                                <RatioSpacer />
                                <div className="absolute inset-0">
                                    <ProfilePhoto profile={match} />
                                </div>
                                <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-1 bg-linear-to-t from-scrim-base-strong to-transparent px-4 pt-20 pb-6">
                                    <GradeIcon name="heart_solid" size={40} className="text-text-brand-primary" />
                                    <h2 className="m-0 text-title-m font-bold text-text-base-primary">Это мэтч!</h2>
                                    <p className="m-0 text-body font-regular text-text-base-secondary">
                                        Вы понравились друг другу — {match.name}
                                    </p>
                                </div>
                            </div>
                            <div className="flex w-full flex-col gap-2">
                                <Button style="primary" size={56} fullWidth label="Написать" onClick={() => undefined} />
                                <Button
                                    style="tertiarySubtle"
                                    size={48}
                                    fullWidth
                                    label="Смотреть дальше"
                                    onClick={() => setMatch(null)}
                                />
                            </div>
                        </div>
                    ) : current ? (
                        <>
                            <div
                                className="relative isolate aspect-[3/4] w-full"
                                role="group"
                                aria-roledescription="колода анкет"
                                aria-label={`${current.name}, ${index + 1} из ${profiles.length}`}
                            >
                                <RatioSpacer />
                                {visible
                                    .map((profile, depth) => {
                                        if (depth === 0) {
                                            return (
                                                <div
                                                    key={profile.id}
                                                    style={runtimeVars({
                                                        'drag-x': dragX,
                                                        'drag-rotate': `${rotate}deg`,
                                                        'like-opacity': String(likeOpacity),
                                                        'skip-opacity': String(skipOpacity),
                                                    })}
                                                    onPointerDown={handlePointerDown}
                                                    onPointerMove={handlePointerMove}
                                                    onPointerUp={handlePointerUp}
                                                    onPointerCancel={handlePointerUp}
                                                    className={[
                                                        'absolute inset-0 z-30 cursor-pointer touch-pan-y select-none overflow-hidden rounded-lg bg-surface-base-weak-plate tap-highlight-transparent',
                                                        'origin-bottom translate-x-(--runtime-drag-x) rotate-(--runtime-drag-rotate)',
                                                        dragging ? '' : 'transition-transform duration-200 ease-out',
                                                    ].join(' ')}
                                                >
                                                    <ProfilePhoto profile={profile} />
                                                    <ProfileCaption profile={profile} />
                                                    <span
                                                        aria-hidden="true"
                                                        className="absolute top-8 left-6 -rotate-12 rounded-md border-2 border-border-success-primary px-3 py-1 text-title-s font-bold uppercase text-text-success-primary opacity-(--runtime-like-opacity)"
                                                    >
                                                        Нравится
                                                    </span>
                                                    <span
                                                        aria-hidden="true"
                                                        className="absolute top-8 right-6 rotate-12 rounded-md border-2 border-border-error-primary px-3 py-1 text-title-s font-bold uppercase text-text-error-primary opacity-(--runtime-skip-opacity)"
                                                    >
                                                        Мимо
                                                    </span>
                                                </div>
                                            );
                                        }
                                        return (
                                            <div
                                                key={profile.id}
                                                aria-hidden="true"
                                                className={[
                                                    'pointer-events-none absolute inset-0 overflow-hidden rounded-lg bg-surface-base-weak-plate transition-transform duration-200 ease-out',
                                                    depth === 1 ? 'z-20' : 'z-10',
                                                    backCardClass[depth],
                                                ].join(' ')}
                                            >
                                                <ProfilePhoto profile={profile} />
                                            </div>
                                        );
                                    })
                                    .reverse()}
                            </div>
                            <div className="flex items-center justify-center gap-6" role="group" aria-label="Решение по анкете">
                                <Button
                                    style="lightBlur"
                                    size={64}
                                    rounding="pill"
                                    iconMode="onlyIcon"
                                    ariaLabel="Пропустить"
                                    disabled={exiting !== null}
                                    state={exiting === 'skip' ? 'pressed' : 'idle'}
                                    icon={<SymbolIcon name="close" size={32} />}
                                    onClick={() => commit('skip')}
                                />
                                <Button
                                    style="primary"
                                    size={64}
                                    rounding="pill"
                                    iconMode="onlyIcon"
                                    ariaLabel="Нравится"
                                    disabled={exiting !== null}
                                    state={exiting === 'like' ? 'pressed' : 'idle'}
                                    icon={<GradeIcon name="heart_solid" size={32} />}
                                    onClick={() => commit('like')}
                                />
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col items-center gap-5 rounded-lg bg-surface-base-weak-plate px-6 py-16 text-center">
                            <p className="m-0 text-body-l font-medium text-text-base-secondary">{emptyText}</p>
                            <Button style="secondaryOverlay" size={48} label="Начать заново" onClick={restart} />
                        </div>
                    )}
                </div>
            </Section>
            <Sticky side="bottom">
                <TabBarApp activeIndex={0} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}

export { ActorDatingScreen };
