import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Section } from '@ds/components/Section';
import type { Color, ComponentVariants, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type VoiceListeningState = 'waiting' | 'listening' | 'paused' | 'recognised' | 'nothingHeard';
type VoiceListeningPlacement = 'viewport' | 'section';
type VoiceListeningGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';

type CandidateVoiceListeningProps = {
    phrase?: Multiline;
    placeholder?: Text;
    retryText?: Multiline;
    defaultState?: VoiceListeningState;
    state?: VoiceListeningState;
    onStateChange?: (state: VoiceListeningState) => void;
    defaultWordCount?: Range<0, 24>;
    wordCount?: number;
    pendingWordCount?: Range<0, 12>;
    onChange?: (value: string) => void;
    statusLabels?: Partial<Record<VoiceListeningState, string>>;
    actionLabels?: Partial<Record<VoiceListeningState, string>>;
    placement?: VoiceListeningPlacement;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: VoiceListeningGap;
    className?: Text;
    ariaLabelledBy?: Text;
};

const GAP_CLASS: Record<VoiceListeningGap, string> = {
    None: 'gap-0',
    Joined: 'gap-0.5',
    Tight: 'gap-2',
    Small: 'gap-3',
    Medium: 'gap-4',
    Wide: 'gap-5',
};

const STATUS_LABELS: Record<VoiceListeningState, string> = {
    waiting: 'Speak now',
    listening: 'Listening',
    paused: 'Paused',
    recognised: 'Got it',
    nothingHeard: 'Nothing heard',
};

const ACTION_LABELS: Record<VoiceListeningState, string> = {
    waiting: 'Pause listening',
    listening: 'Pause listening',
    paused: 'Continue listening',
    recognised: 'Speak again',
    nothingHeard: 'Try again',
};

const BUTTON_STYLE: Record<VoiceListeningState, 'primary' | 'secondaryOverlay'> = {
    waiting: 'primary',
    listening: 'primary',
    paused: 'secondaryOverlay',
    recognised: 'secondaryOverlay',
    nothingHeard: 'primary',
};

const WAVEFORM_CLASS: Record<VoiceListeningState, string> = {
    waiting: 'text-text-brand-primary',
    listening: 'text-text-brand-primary',
    paused: 'text-icon-base-tertiary',
    recognised: 'text-text-brand-primary',
    nothingHeard: 'text-icon-base-tertiary',
};

// How loud the waveform is in each state: 0 is the settled flat line.
const WAVEFORM_LEVEL: Record<VoiceListeningState, number> = {
    waiting: 0.14,
    listening: 1,
    paused: 0,
    recognised: 0,
    nothingHeard: 0,
};

const BAR_COUNT = 49;
const BAR_PITCH = 8;
const BAR_WIDTH = 4;
const WAVEFORM_WIDTH = BAR_COUNT * BAR_PITCH;
const WAVEFORM_HEIGHT = 160;
// A moment of the signal that reads as speech when it is frozen: first paint and reduced motion.
const STILL_TIME = 4;

const FIRST_WORD_DELAY = 1500;
const WORD_DELAY = 520;
const LETTER_DELAY = 45;
const RECOGNISED_DELAY = 1800;
const NOTHING_HEARD_DELAY = 6000;

// Words and syllables travel from right to left, each bar adds its own grain, the edges fade out.
const getBarHeight = (index: number, time: number, level: number) => {
    const x = time * 1.6 + index * 0.19;
    const syllable = Math.abs(Math.sin(x * 2.6 + 1.4 * Math.sin(x * 0.9)));
    const word = Math.min(1, 0.6 + 0.5 * Math.sin(x * 0.8 + 1.9 * Math.sin(x * 0.37)));
    const grain = 0.65 + 0.35 * Math.sin(index * 12.9898 + time * (3 + (index % 5) * 0.7));
    const taper = Math.pow(Math.sin((Math.PI * (index + 1)) / (BAR_COUNT + 1)), 0.6);
    const amplitude = level * word * (0.25 + 0.75 * syllable) * grain * taper;
    return Math.round((BAR_WIDTH + (WAVEFORM_HEIGHT - BAR_WIDTH) * amplitude) * 10) / 10;
};

const getBarHeights = (time: number, level: number) =>
    Array.from({ length: BAR_COUNT }, (_, index) => getBarHeight(index, time, level));

const VoiceWaveform = ({ state }: { state: VoiceListeningState }) => {
    const barsRef = useRef<SVGGElement>(null);
    const levelRef = useRef(WAVEFORM_LEVEL[state]);
    const timeRef = useRef(STILL_TIME);
    // Only the first paint comes from React; afterwards the frames write to the bars directly.
    const [initialHeights] = useState(() => getBarHeights(STILL_TIME, WAVEFORM_LEVEL[state]));

    useEffect(() => {
        const target = WAVEFORM_LEVEL[state];
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let frame = 0;
        let previous = 0;

        const draw = () => {
            Array.from(barsRef.current?.children ?? []).forEach((bar, index) => {
                const height = getBarHeight(index, timeRef.current, levelRef.current);
                bar.setAttribute('height', String(height));
                bar.setAttribute('y', String((WAVEFORM_HEIGHT - height) / 2));
            });
        };
        const tick = (now: number) => {
            const delta = previous ? Math.min((now - previous) / 1000, 0.05) : 0;
            previous = now;
            timeRef.current += delta;
            levelRef.current += (target - levelRef.current) * (1 - Math.exp(-delta * 7));
            if (Math.abs(target - levelRef.current) < 0.004) levelRef.current = target;
            draw();
            if (target > 0 || levelRef.current > 0) frame = window.requestAnimationFrame(tick);
        };
        const start = () => {
            window.cancelAnimationFrame(frame);
            previous = 0;
            if (motion.matches) {
                timeRef.current = STILL_TIME;
                levelRef.current = target;
                draw();
                return;
            }
            frame = window.requestAnimationFrame(tick);
        };

        start();
        motion.addEventListener('change', start);
        return () => {
            window.cancelAnimationFrame(frame);
            motion.removeEventListener('change', start);
        };
    }, [state]);

    return (
        <div className={`flex justify-center transition-colors ${WAVEFORM_CLASS[state]}`} aria-hidden="true">
            <svg
                width={WAVEFORM_WIDTH}
                height={WAVEFORM_HEIGHT}
                viewBox={`0 0 ${WAVEFORM_WIDTH} ${WAVEFORM_HEIGHT}`}
                fill="none"
                focusable="false"
                className="block h-auto max-w-full"
            >
                <g ref={barsRef} fill="currentColor">
                    {initialHeights.map((height, index) => (
                        <rect
                            key={index}
                            x={index * BAR_PITCH + (BAR_PITCH - BAR_WIDTH) / 2}
                            y={(WAVEFORM_HEIGHT - height) / 2}
                            width={BAR_WIDTH}
                            height={height}
                            rx={BAR_WIDTH / 2}
                        />
                    ))}
                </g>
            </svg>
        </div>
    );
};

/**
 * Section. The voice search listening block: a status line, the recognised text in large type, a live waveform and a round microphone button; not a search field.
 * The body of a voice search screen. It fills the height between the top bar and the bottom bar. The microphone pauses and resumes. Do not add a SearchPanel or a second microphone next to it.
 * The waveform is drawn from raw SVG because the design system has no waveform or chart component.
 * States: waiting, listening, paused, recognised, nothingHeard.
 * Copy one of these:
 * - Listening — <CandidateVoiceListening />.
 * - Waiting for speech — <CandidateVoiceListening defaultState="waiting" />.
 * - Paused — <CandidateVoiceListening defaultState="paused" defaultWordCount={6} />.
 * - Phrase recognised — <CandidateVoiceListening defaultState="recognised" />.
 * - Nothing heard — <CandidateVoiceListening defaultState="nothingHeard" />.
 * @labels ivi, section, candidate
 */
const CandidateVoiceListening = ({
    phrase = 'A funny detective movie the whole family can watch tonight',
    placeholder = 'Name a title, an actor or a mood',
    retryText = 'Tap the microphone and try again',
    defaultState = 'listening',
    state,
    onStateChange,
    defaultWordCount = 5,
    wordCount,
    pendingWordCount = 2,
    onChange,
    statusLabels,
    actionLabels,
    placement = 'viewport',
    spacingTop = 4,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Wide',
    className = '',
    ariaLabelledBy,
}: CandidateVoiceListeningProps) => {
    const [localState, setLocalState] = useState<VoiceListeningState>(state ?? defaultState);
    const [localWordCount, setLocalWordCount] = useState<number>(() => {
        const initialState = state ?? defaultState;
        return initialState === 'waiting' || initialState === 'nothingHeard' ? 0 : defaultWordCount;
    });
    const columnRef = useRef<HTMLDivElement>(null);
    const callbacksRef = useRef({ onChange, onStateChange });

    const currentState = state ?? localState;
    const isLive = currentState === 'waiting' || currentState === 'listening';
    const isWordCountControlled = wordCount !== undefined;
    const words = phrase.split(/\s+/).filter(Boolean);
    const totalWords = words.length;

    const getHeardCount = () => {
        if (currentState === 'recognised') return totalWords;
        if (currentState === 'waiting' || currentState === 'nothingHeard') return 0;
        return Math.max(0, Math.min(wordCount ?? localWordCount, totalWords));
    };
    const heardCount = getHeardCount();
    const heardWords = words.slice(0, heardCount);
    const heardText = heardWords.join(' ');
    const confirmedCount = currentState === 'recognised' ? totalWords : heardCount - pendingWordCount;
    const nextWordLength = words[heardCount]?.length ?? 0;

    useEffect(() => {
        callbacksRef.current = { onChange, onStateChange };
    });

    const changeState = (next: VoiceListeningState) => {
        setLocalState(next);
        callbacksRef.current.onStateChange?.(next);
    };

    // The screen always holds the text that is visible now, including the first paint and a restart.
    useEffect(() => {
        callbacksRef.current.onChange?.(heardText);
    }, [heardText]);

    // Without a recogniser behind `wordCount` the phrase is heard word by word, at the pace of speech.
    useEffect(() => {
        if (!isLive || isWordCountControlled) return undefined;
        const goTo = (next: VoiceListeningState) => {
            setLocalState(next);
            callbacksRef.current.onStateChange?.(next);
        };
        if (totalWords === 0) {
            const timer = window.setTimeout(() => goTo('nothingHeard'), NOTHING_HEARD_DELAY);
            return () => window.clearTimeout(timer);
        }
        if (heardCount >= totalWords) {
            const timer = window.setTimeout(() => goTo('recognised'), RECOGNISED_DELAY);
            return () => window.clearTimeout(timer);
        }
        const delay = heardCount === 0 ? FIRST_WORD_DELAY : WORD_DELAY + nextWordLength * LETTER_DELAY;
        const timer = window.setTimeout(() => {
            setLocalWordCount(heardCount + 1);
            if (currentState === 'waiting') goTo('listening');
        }, delay);
        return () => window.clearTimeout(timer);
    }, [currentState, heardCount, isLive, isWordCountControlled, nextWordLength, totalWords]);

    // Fills what the bars leave free: Sticky keeps their height as padding on the shared parent.
    useLayoutEffect(() => {
        const column = columnRef.current;
        const section = column?.closest<HTMLElement>('section');
        const parent = section?.parentElement;
        if (placement !== 'viewport' || !column || !section || !parent) return undefined;

        let frame = 0;
        const fill = () => {
            const columnRect = column.getBoundingClientRect();
            const top = columnRect.top + window.scrollY;
            const sectionPadding = section.getBoundingClientRect().bottom - columnRect.bottom;
            const barPadding = Number.parseFloat(window.getComputedStyle(parent).paddingBottom) || 0;
            const height = Math.max(0, Math.floor(window.innerHeight - top - sectionPadding - barPadding));
            const minHeight = `${height}px`;
            if (column.style.minHeight !== minHeight) column.style.minHeight = minHeight;
        };
        // The fill resizes the observed parent, so it waits for the next frame instead of looping in this one.
        const scheduleFill = () => {
            window.cancelAnimationFrame(frame);
            frame = window.requestAnimationFrame(fill);
        };

        fill();
        const observer = new ResizeObserver(scheduleFill);
        observer.observe(parent, { box: 'border-box' });
        window.addEventListener('resize', fill);
        return () => {
            window.cancelAnimationFrame(frame);
            observer.disconnect();
            window.removeEventListener('resize', fill);
            column.style.minHeight = '';
        };
    }, [placement]);

    const toggle = () => {
        if (isLive) {
            changeState('paused');
            return;
        }
        if (currentState === 'paused') {
            changeState(heardCount > 0 ? 'listening' : 'waiting');
            return;
        }
        setLocalWordCount(0);
        changeState('waiting');
    };

    const renderText = () => {
        if (currentState === 'nothingHeard') return <span className="text-text-base-secondary">{retryText}</span>;
        if (heardCount === 0) return <span className="text-text-base-tertiary">{placeholder}</span>;
        return heardWords.map((word, index) => (
            <span
                key={index}
                className={`transition-colors ${index < confirmedCount ? 'text-text-base-primary' : 'text-text-base-tertiary'}`}
            >
                {index > 0 ? ` ${word}` : word}
            </span>
        ));
    };

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            ariaLabelledBy={ariaLabelledBy}
            className={`font-sans text-text-base-primary ${className}`}
        >
            <div ref={columnRef} className={`flex min-w-0 flex-col ${GAP_CLASS[gap]}`}>
                <div className="flex min-w-0 flex-1 flex-col justify-center gap-3">
                    <p role="status" className="m-0 text-body-l font-medium text-text-base-secondary">
                        {statusLabels?.[currentState] ?? STATUS_LABELS[currentState]}
                    </p>
                    <div className="flex min-w-0 text-title-l font-bold">
                        <p aria-live="polite" aria-atomic="false" className="m-0 min-w-0 flex-1 wrap-anywhere">
                            {renderText()}
                        </p>
                        {/* Holds the height of three lines, so new lines never move the waveform. */}
                        <span aria-hidden="true" className="w-0 shrink-0 overflow-hidden">
                            {'\u00A0'}
                            <br />
                            {'\u00A0'}
                            <br />
                            {'\u00A0'}
                        </span>
                    </div>
                </div>
                <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                    <VoiceWaveform state={currentState} />
                </Section>
                <div className="flex justify-center">
                    <div className="w-16 shrink-0">
                        <Button
                            style={BUTTON_STYLE[currentState]}
                            size={64}
                            rounding="pill"
                            paddingX="empty"
                            fullWidth
                            assetOnly
                            assetSize="large"
                            ariaLabel={actionLabels?.[currentState] ?? ACTION_LABELS[currentState]}
                            onClick={toggle}
                            leftSide={
                                <DefaultIcon
                                    name="voice_search_solid"
                                    size={32}
                                    color="currentColor"
                                    className="text-text-base-primary"
                                />
                            }
                        />
                    </div>
                </div>
            </div>
        </Section>
    );
};

export const candidateVoiceListeningMeta = {
    phrase: { label: 'Recognised phrase' },
    placeholder: { hideable: true },
    retryText: { label: 'Invitation to try again' },
    defaultState: { label: 'State' },
    state: { hidden: true },
    onStateChange: { hidden: true },
    defaultWordCount: { label: 'Words heard' },
    wordCount: { hidden: true },
    pendingWordCount: { label: 'Dimmed words' },
    onChange: { hidden: true },
    statusLabels: { hidden: true },
    actionLabels: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateVoiceListeningProps>;

export const candidateVoiceListeningVariants = [
    { name: 'Listening', element: <CandidateVoiceListening placement="section" /> },
    { name: 'Waiting for speech', element: <CandidateVoiceListening placement="section" defaultState="waiting" /> },
    {
        name: 'Paused',
        element: <CandidateVoiceListening placement="section" defaultState="paused" defaultWordCount={6} />,
    },
    { name: 'Phrase recognised', element: <CandidateVoiceListening placement="section" defaultState="recognised" /> },
    { name: 'Nothing heard', element: <CandidateVoiceListening placement="section" defaultState="nothingHeard" /> },
] satisfies ComponentVariants;

const PreviewGroup = ({ label, children }: { label: Text; children: ReactNode }) => (
    <div className="flex min-w-0 flex-col gap-3">
        <p className="m-0 px-4 text-body font-medium text-text-base-tertiary">{label}</p>
        {children}
    </div>
);

const Preview = () => {
    const [text, setText] = useState('');
    return (
        <div className="flex flex-col gap-8 bg-surface-base-page py-6 font-sans text-text-base-primary">
            <PreviewGroup label="Listening · tap the microphone to pause and resume">
                <CandidateVoiceListening placement="section" onChange={setText} />
                <p className="m-0 px-4 text-body font-regular text-text-base-secondary">Reported to the screen: {text}</p>
            </PreviewGroup>
            <PreviewGroup label="Waiting for speech">
                <CandidateVoiceListening placement="section" defaultState="waiting" />
            </PreviewGroup>
            <PreviewGroup label="Paused">
                <CandidateVoiceListening placement="section" defaultState="paused" defaultWordCount={6} />
            </PreviewGroup>
            <PreviewGroup label="Phrase recognised">
                <CandidateVoiceListening placement="section" defaultState="recognised" />
            </PreviewGroup>
            <PreviewGroup label="Nothing heard">
                <CandidateVoiceListening placement="section" defaultState="nothingHeard" />
            </PreviewGroup>
        </div>
    );
};

export { CandidateVoiceListening };
export { Preview as CandidateVoiceListeningPreview };
