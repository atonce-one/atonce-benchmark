import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Section } from '@ds/components/Section';
import { runtimeVars } from '@ds/components/internal/runtime';
import type { Color, ComponentVariants, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type VoiceListeningState = 'listening' | 'paused' | 'recognised' | 'notRecognised';
type VoiceListeningGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';

type CandidateVoiceListeningProps = {
    text?: Multiline;
    heardWords?: Range<0, 40>;
    pendingWords?: Range<0, 6>;
    state?: VoiceListeningState;
    defaultState?: VoiceListeningState;
    onChange?: (state: VoiceListeningState) => void;
    demo?: boolean;
    prompt?: Text;
    hint?: Text;
    listeningText?: Text;
    pausedText?: Text;
    recognisedText?: Text;
    notRecognisedText?: Text;
    pauseLabel?: Text;
    resumeLabel?: Text;
    restartLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: VoiceListeningGap;
    className?: Text;
    ariaLabelledBy?: Text;
};

const WAVE_CLASS: Record<VoiceListeningState, string> = {
    listening: 'text-text-brand-primary',
    paused: 'text-icon-base-tertiary',
    recognised: 'text-text-brand-primary',
    notRecognised: 'text-icon-base-tertiary',
};

const GLOW_CLASS: Record<VoiceListeningState, string> = {
    listening: 'opacity-100',
    paused: 'opacity-40',
    recognised: 'opacity-40',
    notRecognised: 'opacity-40',
};

const GAP_CLASS: Record<VoiceListeningGap, string> = {
    None: 'gap-0',
    Joined: 'gap-0.5',
    Tight: 'gap-2',
    Small: 'gap-3',
    Medium: 'gap-4',
    Wide: 'gap-6',
};

// Waveform geometry in SVG units, 1:1 with px at the 393px screen width.
const BAR_COUNT = 39;
const BAR_WIDTH = 5;
const BAR_STEP = 10;
const WAVE_WIDTH = BAR_COUNT * BAR_STEP - (BAR_STEP - BAR_WIDTH);
const WAVE_HEIGHT = 144;
const BAR_INDEXES = Array.from({ length: BAR_COUNT }, (_, index) => index);

const GLOW_SIZE = 224;

// The moment of the wave used whenever it has to stand still at varied heights.
const STILL_TIME = 1.7;
const QUIET_LEVEL = 0.4;
const SETTLED_LEVEL = 0.5;

const FIRST_WORD_DELAY = 1400;
const NEXT_WORD_DELAY = 340;
const FINISH_DELAY = 1100;
const DEMO_START_WORDS = 6;
const SPOKEN_CHUNK = 4;

const voiceLevel = (index: number, time: number) => {
    const envelope = 0.3 + 0.7 * Math.sin((Math.PI * (index + 0.5)) / BAR_COUNT);
    const wave =
        0.5 * Math.abs(Math.sin(time * 3.1 + index * 0.55)) +
        0.32 * Math.abs(Math.sin(time * 5.3 + index * 1.7)) +
        0.18 * Math.abs(Math.sin(time * 1.7 + index * 0.23));
    return envelope * wave;
};

const targetLevel = (state: VoiceListeningState, hasWords: boolean, index: number, time: number) => {
    if (state === 'listening') return voiceLevel(index, time) * (hasWords ? 1 : QUIET_LEVEL);
    if (state === 'recognised') return voiceLevel(index, STILL_TIME) * SETTLED_LEVEL;
    return 0;
};

const barGeometry = (level: number) => {
    const height = Math.max(BAR_WIDTH, level * WAVE_HEIGHT);
    return { y: ((WAVE_HEIGHT - height) / 2).toFixed(2), height: height.toFixed(2) };
};

const useReducedMotion = () => {
    const [reduced, setReduced] = useState(false);
    useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setReduced(query.matches);
        update();
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);
    return reduced;
};

const useMeasureEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Free height between the bars pinned beside the section, without the section's own vertical padding.
// Undefined when the section stands without pinned bars: the block then keeps its natural height.
const useFreeHeight = (ref: RefObject<HTMLDivElement | null>, spacingTop: number, spacingBottom: number) => {
    const [freeHeight, setFreeHeight] = useState<number>();
    useMeasureEffect(() => {
        const body = ref.current?.parentElement;
        const page = body?.closest('section')?.parentElement;
        if (!body || !page) return undefined;
        const bars = Array.from(page.children).filter(
            (node): node is HTMLElement => node instanceof HTMLElement && node.dataset.stickySide !== undefined,
        );
        if (bars.length === 0) {
            setFreeHeight(undefined);
            return undefined;
        }
        const measure = () => {
            const barsHeight = bars.reduce((sum, bar) => sum + bar.offsetHeight, 0);
            const { paddingTop, paddingBottom } = window.getComputedStyle(body);
            const padding = Number.parseFloat(paddingTop) + Number.parseFloat(paddingBottom);
            setFreeHeight(Math.max(0, window.innerHeight - barsHeight - padding));
        };
        measure();
        const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
        bars.forEach((bar) => observer?.observe(bar));
        window.addEventListener('resize', measure);
        return () => {
            observer?.disconnect();
            window.removeEventListener('resize', measure);
        };
    }, [ref, spacingTop, spacingBottom]);
    return freeHeight;
};

const Waveform = ({ state, hasWords }: { state: VoiceListeningState; hasWords: boolean }) => {
    const reducedMotion = useReducedMotion();
    // Rendered once; after mount the effect below owns the bar geometry.
    const [initialLevels] = useState(() => BAR_INDEXES.map((index) => targetLevel(state, hasWords, index, STILL_TIME)));
    const levels = useRef<number[]>(initialLevels);
    const bars = useRef<(SVGRectElement | null)[]>([]);

    useEffect(() => {
        const draw = () => {
            levels.current.forEach((level, index) => {
                const geometry = barGeometry(level);
                bars.current[index]?.setAttribute('y', geometry.y);
                bars.current[index]?.setAttribute('height', geometry.height);
            });
        };
        if (reducedMotion) {
            levels.current = BAR_INDEXES.map((index) => targetLevel(state, hasWords, index, STILL_TIME));
            draw();
            return undefined;
        }
        let frame = 0;
        const tick = (now: number) => {
            let settled = true;
            levels.current = levels.current.map((level, index) => {
                const target = targetLevel(state, hasWords, index, now / 1000);
                if (Math.abs(target - level) > 0.002) settled = false;
                return level + (target - level) * 0.16;
            });
            draw();
            if (state === 'listening' || !settled) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [state, hasWords, reducedMotion]);

    return (
        <svg
            viewBox={`0 0 ${WAVE_WIDTH} ${WAVE_HEIGHT}`}
            height={WAVE_HEIGHT}
            fill="none"
            aria-hidden="true"
            className={`block w-full transition-colors duration-200 ${WAVE_CLASS[state]}`}
        >
            {BAR_INDEXES.map((index) => {
                const geometry = barGeometry(initialLevels[index] ?? 0);
                return (
                    <rect
                        key={index}
                        ref={(node) => {
                            bars.current[index] = node;
                        }}
                        x={index * BAR_STEP}
                        y={geometry.y}
                        width={BAR_WIDTH}
                        height={geometry.height}
                        rx={BAR_WIDTH / 2}
                        fill="currentColor"
                    />
                );
            })}
        </svg>
    );
};

const Glow = ({ state }: { state: VoiceListeningState }) => {
    const gradientId = `voice-glow-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
    return (
        <svg
            width={GLOW_SIZE}
            height={GLOW_SIZE}
            viewBox={`0 0 ${GLOW_SIZE} ${GLOW_SIZE}`}
            fill="none"
            aria-hidden="true"
            className={`pointer-events-none col-start-1 row-start-1 block text-text-brand-primary transition-opacity duration-200 ${GLOW_CLASS[state]}`}
        >
            <defs>
                <radialGradient id={gradientId}>
                    <stop offset="0" stopColor="currentColor" stopOpacity="0.55" />
                    <stop offset="0.28" stopColor="currentColor" stopOpacity="0.48" />
                    <stop offset="0.5" stopColor="currentColor" stopOpacity="0.2" />
                    <stop offset="0.75" stopColor="currentColor" stopOpacity="0.05" />
                    <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                </radialGradient>
            </defs>
            <circle cx={GLOW_SIZE / 2} cy={GLOW_SIZE / 2} r={GLOW_SIZE / 2} fill={`url(#${gradientId})`} />
        </svg>
    );
};

/**
 * Section. The voice search listening block: a status line, the recognised text, a waveform and a round microphone button; not a search field and not an audio player.
 * Stands once, between the top bar and the bottom button of a voice search screen. Tapping the microphone pauses and resumes. The text grows word by word as a demonstration, without microphone access. The waveform and the glow are drawn from raw SVG because no such component exists.
 * Copy one of these:
 * - Listening with partial text — <CandidateVoiceListening />.
 * - Listening before any words — <CandidateVoiceListening heardWords={0} />.
 * - Listening, text held still — <CandidateVoiceListening demo={false} heardWords={9} />.
 * - Paused — <CandidateVoiceListening defaultState="paused" />.
 * - Recognised — <CandidateVoiceListening defaultState="recognised" />.
 * - Not recognised — <CandidateVoiceListening defaultState="notRecognised" />.
 * @labels ivi, section, candidate
 */
const CandidateVoiceListening = ({
    text = 'A slow detective series set by the sea with a twist at the very end',
    heardWords,
    pendingWords = 2,
    state,
    defaultState = 'listening',
    onChange,
    demo = true,
    prompt = 'Say a title, an actor or a mood',
    hint = 'Tap the microphone and say it again',
    listeningText = 'Listening',
    pausedText = 'Paused, tap the microphone to continue',
    recognisedText = 'Got it',
    notRecognisedText = 'Nothing recognised',
    pauseLabel = 'Pause listening',
    resumeLabel = 'Resume listening',
    restartLabel = 'Start a new voice search',
    spacingTop = 4,
    spacingBottom = 4,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Wide',
    className = '',
    ariaLabelledBy,
}: CandidateVoiceListeningProps) => {
    const words = text.split(/\s+/).filter(Boolean);
    const [localState, setLocalState] = useState<VoiceListeningState>(defaultState);
    const [demoWords, setDemoWords] = useState<number>(heardWords ?? DEMO_START_WORDS);
    const current = state ?? localState;
    const layoutRef = useRef<HTMLDivElement>(null);
    const freeHeight = useFreeHeight(layoutRef, spacingTop, spacingBottom);

    const changeState = (next: VoiceListeningState) => {
        if (state === undefined) setLocalState(next);
        onChange?.(next);
    };

    const demoRunning = demo && current === 'listening';
    const demoFinished = demoWords >= words.length;

    useEffect(() => {
        if (!demoRunning) return undefined;
        const delay = demoFinished ? FINISH_DELAY : demoWords === 0 ? FIRST_WORD_DELAY : NEXT_WORD_DELAY;
        const timer = window.setTimeout(() => {
            if (demoFinished) changeState('recognised');
            else setDemoWords(demoWords + 1);
        }, delay);
        return () => window.clearTimeout(timer);
    }, [demoRunning, demoFinished, demoWords]);

    const heard = Math.min(words.length, demo ? demoWords : (heardWords ?? words.length));
    const shown = current === 'recognised' ? words.length : current === 'notRecognised' ? 0 : heard;
    const confirmed = current === 'recognised' ? shown : Math.max(0, shown - pendingWords);

    const statusText: Record<VoiceListeningState, string> = {
        listening: listeningText,
        paused: pausedText,
        recognised: recognisedText,
        notRecognised: notRecognisedText,
    };
    const buttonLabel: Record<VoiceListeningState, string> = {
        listening: pauseLabel,
        paused: resumeLabel,
        recognised: restartLabel,
        notRecognised: restartLabel,
    };

    // While listening the screen reader gets confirmed words in small groups, not one by one.
    const spokenWords = current === 'listening' ? confirmed - (confirmed % SPOKEN_CHUNK) : shown;
    const message = current === 'notRecognised' ? hint : shown === 0 ? prompt : '';
    const spokenText = message || words.slice(0, spokenWords).join(' ');

    const handleMicrophone = () => {
        if (current === 'listening') {
            changeState('paused');
            return;
        }
        if (current !== 'paused') setDemoWords(0);
        changeState('listening');
    };

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap="None"
            ariaLabelledBy={ariaLabelledBy}
            className={`font-sans text-text-base-primary ${className}`}
        >
            {/* The empty first cell holds the measured free height. The content shares its row, so it stretches to that height and still grows past it when it is taller. */}
            <div ref={layoutRef} className="grid grid-cols-1">
            <div aria-hidden="true" className="col-start-1 row-start-1 h-runtime" style={runtimeVars({ height: freeHeight })} />
            <div className={`col-start-1 row-start-1 flex min-w-0 flex-col justify-between ${GAP_CLASS[gap]}`}>
            <div className="flex min-w-0 flex-col gap-3">
                <p role="status" className="m-0 text-body-l font-medium text-text-base-secondary">
                    {statusText[current]}
                </p>
                <p aria-live="polite" className="sr-only">
                    {spokenText}
                </p>
                {/* Every word keeps its place from the start, so nothing below moves while the text grows. */}
                <div aria-hidden="true" className="grid min-w-0 text-title-l font-bold">
                    <p className="col-start-1 row-start-1 m-0 min-w-0 wrap-anywhere">
                        {words.map((word, index) => (
                            <span
                                key={`${index}-${word}`}
                                className={`transition duration-200 motion-reduce:transition-none ${
                                    index < confirmed ? 'text-text-base-primary' : 'text-text-base-tertiary'
                                } ${index < shown ? 'opacity-100' : 'opacity-0'}`}
                            >
                                {index > 0 ? ' ' : ''}
                                {word}
                            </span>
                        ))}
                    </p>
                    {message && (
                        <p
                            className={`col-start-1 row-start-1 m-0 min-w-0 wrap-anywhere ${
                                current === 'notRecognised' ? 'text-text-base-primary' : 'text-text-base-tertiary'
                            }`}
                        >
                            {message}
                        </p>
                    )}
                </div>
            </div>
            <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                <Waveform state={current} hasWords={shown > 0} />
            </Section>
            <div className="grid place-items-center">
                <Glow state={current} />
                <div className="relative col-start-1 row-start-1">
                    <Button
                        style="primary"
                        size={64}
                        rounding="pill"
                        paddingX="empty"
                        assetOnly
                        assetSize="large"
                        ariaLabel={buttonLabel[current]}
                        onClick={handleMicrophone}
                        leftSide={
                            <DefaultIcon name="voice_search" size={32} color="currentColor" className="text-text-base-primary" />
                        }
                    />
                </div>
            </div>
            </div>
            </div>
        </Section>
    );
};

export const candidateVoiceListeningMeta = {
    text: { label: 'Recognised text' },
    heardWords: { label: 'Words heard' },
    pendingWords: { label: 'Words still being recognised' },
    state: { hidden: true },
    defaultState: { label: 'State' },
    onChange: { hidden: true },
    demo: { label: 'Demonstration' },
    prompt: { label: 'Text before any words' },
    hint: { label: 'Text when not recognised' },
    listeningText: { label: 'Status · listening' },
    pausedText: { label: 'Status · paused' },
    recognisedText: { label: 'Status · recognised' },
    notRecognisedText: { label: 'Status · not recognised' },
    pauseLabel: { hidden: true },
    resumeLabel: { hidden: true },
    restartLabel: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateVoiceListeningProps>;

export const candidateVoiceListeningVariants = [
    { name: 'Listening with partial text', element: <CandidateVoiceListening /> },
    { name: 'Listening before any words', element: <CandidateVoiceListening demo={false} heardWords={0} /> },
    { name: 'Listening, text held still', element: <CandidateVoiceListening demo={false} heardWords={9} /> },
    { name: 'Paused', element: <CandidateVoiceListening defaultState="paused" /> },
    { name: 'Recognised', element: <CandidateVoiceListening defaultState="recognised" /> },
    { name: 'Not recognised', element: <CandidateVoiceListening defaultState="notRecognised" /> },
] satisfies ComponentVariants;

const PreviewGroup = ({ label, children }: { label: Text; children: ReactNode }) => (
    <div className="flex min-w-0 flex-col gap-3">
        <p className="m-0 text-body font-medium text-text-base-secondary">{label}</p>
        {children}
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page py-6 font-sans text-text-base-primary">
        <PreviewGroup label="Demonstration from the first word, tap the microphone to pause">
            <CandidateVoiceListening heardWords={0} />
        </PreviewGroup>
        <PreviewGroup label="Listening before any words">
            <CandidateVoiceListening demo={false} heardWords={0} />
        </PreviewGroup>
        <PreviewGroup label="Listening with partial text">
            <CandidateVoiceListening demo={false} heardWords={9} />
        </PreviewGroup>
        <PreviewGroup label="Paused">
            <CandidateVoiceListening defaultState="paused" heardWords={9} />
        </PreviewGroup>
        <PreviewGroup label="Recognised">
            <CandidateVoiceListening defaultState="recognised" />
        </PreviewGroup>
        <PreviewGroup label="Not recognised">
            <CandidateVoiceListening defaultState="notRecognised" />
        </PreviewGroup>
    </div>
);

export { CandidateVoiceListening };
export { Preview as CandidateVoiceListeningPreview };
