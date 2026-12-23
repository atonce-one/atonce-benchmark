import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Section } from '@ds/components/Section';
import type { Color, ComponentVariants, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type VoiceListeningState = 'listening' | 'paused' | 'nothingHeard';

type CandidateVoiceListeningProps = {
    state?: VoiceListeningState;
    defaultState?: VoiceListeningState;
    onStateChange?: (state: VoiceListeningState) => void;
    text?: Multiline;
    pendingText?: Multiline;
    onSearch?: (text: string) => void;
    listeningTitle?: Text;
    pausedTitle?: Text;
    nothingHeardTitle?: Text;
    hint?: Multiline;
    retryHint?: Multiline;
    searchLabel?: Text;
    pauseAriaLabel?: Text;
    resumeAriaLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

// A tap on the microphone pauses while listening and starts listening from any other state.
const NEXT_STATE: Record<VoiceListeningState, VoiceListeningState> = {
    listening: 'paused',
    paused: 'listening',
    nothingHeard: 'listening',
};

const MICROPHONE_STYLE: Record<VoiceListeningState, 'primary' | 'secondaryOverlay'> = {
    listening: 'primary',
    paused: 'secondaryOverlay',
    nothingHeard: 'secondaryOverlay',
};

// Waveform geometry in SVG units; one unit is about one pixel on a 393px screen.
const BAR_COUNT = 45;
const BAR_WIDTH = 4;
const BAR_STEP = 8;
const WAVE_WIDTH = BAR_COUNT * BAR_STEP - (BAR_STEP - BAR_WIDTH);
const WAVE_HEIGHT = 96;
const BARS = Array.from({ length: BAR_COUNT }, (_, index) => index);

const QUIET_LEVEL = 0.4;
const GLOW_SIZE = 168;

const barHeight = (index: number, level: number, time: number) => {
    const position = (index / (BAR_COUNT - 1)) * 2 - 1;
    const envelope = 1 - 0.8 * position * position;
    const grain = 0.75 + 0.25 * Math.sin(index * 12.99);
    const wave = Math.abs(
        0.5 * Math.sin(index * 0.55 + time * 2.6 + 1) +
            0.35 * Math.sin(index * 1.3 - time * 3.8) +
            0.25 * Math.sin(index * 0.21 + time * 1.4 + 2),
    );
    return BAR_WIDTH + (WAVE_HEIGHT - BAR_WIDTH) * level * envelope * grain * Math.min(1, 0.12 + wave);
};

const drawWaveform = (svg: SVGSVGElement, level: number, time: number) => {
    Array.from(svg.children).forEach((bar, index) => {
        const height = barHeight(index, level, time);
        bar.setAttribute('height', height.toFixed(2));
        bar.setAttribute('y', ((WAVE_HEIGHT - height) / 2).toFixed(2));
    });
};

const glowRadius = (level: number, time: number) => 40 + level * (36 + 7 * Math.sin(time * 2.4));
const glowOpacity = (level: number, time: number) => level * (0.8 + 0.2 * Math.sin(time * 2.4));

const drawGlow = (svg: SVGSVGElement, level: number, time: number) => {
    const circle = svg.querySelector('circle');
    circle?.setAttribute('r', glowRadius(level, time).toFixed(2));
    circle?.setAttribute('opacity', glowOpacity(level, time).toFixed(3));
};

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const useReducedMotion = () => {
    const [reduced, setReduced] = useState(
        () => typeof window !== 'undefined' && window.matchMedia(REDUCED_MOTION_QUERY).matches,
    );
    useEffect(() => {
        const media = window.matchMedia(REDUCED_MOTION_QUERY);
        const update = () => setReduced(media.matches);
        update();
        media.addEventListener('change', update);
        return () => media.removeEventListener('change', update);
    }, []);
    return reduced;
};

// Eases the level to its target and redraws the SVG; the loop stops once a zero target has settled.
const useLevelAnimation = (target: number, draw: (svg: SVGSVGElement, level: number, time: number) => void) => {
    const svgRef = useRef<SVGSVGElement>(null);
    const levelRef = useRef(target);
    const timeRef = useRef(0);
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        const svg = svgRef.current;
        if (!svg) return;
        if (reducedMotion) {
            levelRef.current = target;
            draw(svg, target, timeRef.current);
            return;
        }
        let frame = 0;
        let previous = performance.now();
        const tick = (now: number) => {
            const delta = Math.min(Math.max((now - previous) / 1000, 0), 0.05);
            previous = now;
            timeRef.current += delta;
            levelRef.current += (target - levelRef.current) * Math.min(1, delta * 6);
            const settled = target === 0 && levelRef.current < 0.01;
            if (settled) levelRef.current = 0;
            draw(svg, levelRef.current, timeRef.current);
            if (!settled) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [target, draw, reducedMotion]);

    return svgRef;
};

const Waveform = ({ level }: { level: number }) => {
    const svgRef = useLevelAnimation(level, drawWaveform);
    // Frozen first frame: later heights are written by the animation, not by React.
    const [initialLevel] = useState(level);
    return (
        <svg
            ref={svgRef}
            viewBox={`0 0 ${WAVE_WIDTH} ${WAVE_HEIGHT}`}
            fill="none"
            aria-hidden="true"
            className="block h-auto w-full text-text-brand-primary"
        >
            {BARS.map((index) => {
                const height = barHeight(index, initialLevel, 0);
                return (
                    <rect
                        key={index}
                        x={index * BAR_STEP}
                        y={((WAVE_HEIGHT - height) / 2).toFixed(2)}
                        width={BAR_WIDTH}
                        height={height.toFixed(2)}
                        rx={BAR_WIDTH / 2}
                        fill="currentColor"
                    />
                );
            })}
        </svg>
    );
};

const MicrophoneGlow = ({ active }: { active: boolean }) => {
    const level = active ? 1 : 0;
    const svgRef = useLevelAnimation(level, drawGlow);
    const [initialLevel] = useState(level);
    const gradientId = `voice-glow-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
    return (
        <svg
            ref={svgRef}
            width={GLOW_SIZE}
            height={GLOW_SIZE}
            viewBox={`0 0 ${GLOW_SIZE} ${GLOW_SIZE}`}
            fill="none"
            aria-hidden="true"
            className="pointer-events-none block text-text-brand-primary"
        >
            <defs>
                <radialGradient id={gradientId}>
                    <stop offset="0" stopColor="currentColor" stopOpacity="0.6" />
                    <stop offset="0.4" stopColor="currentColor" stopOpacity="0.45" />
                    <stop offset="0.7" stopColor="currentColor" stopOpacity="0.14" />
                    <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                </radialGradient>
            </defs>
            <circle
                cx={GLOW_SIZE / 2}
                cy={GLOW_SIZE / 2}
                r={glowRadius(initialLevel, 0)}
                opacity={glowOpacity(initialLevel, 0)}
                fill={`url(#${gradientId})`}
            />
        </svg>
    );
};

/**
 * Section. The voice search block that fills the screen under the top bar: listening status, recognised text, waveform, microphone and search button; not a text search field.
 * The microphone pauses and resumes, the search button reports the recognised text. Do not confuse it with SearchPanel, which is typed search.
 * The waveform and the glow are drawn from raw SVG because the design system has no component for them.
 * text holds the confirmed words, pendingText the words that may still change. Speech recognition itself stays outside.
 * Copy one of these:
 * - Text arriving — <CandidateVoiceListening text="Something funny to watch" pendingText="with the kids tonight" />.
 * - No text yet — <CandidateVoiceListening text="" pendingText="" />.
 * - Paused — <CandidateVoiceListening defaultState="paused" text="Something funny to watch with the kids" pendingText="" />.
 * - Nothing heard — <CandidateVoiceListening defaultState="nothingHeard" text="" pendingText="" />.
 * @labels ivi, section, candidate
 */
const CandidateVoiceListening = ({
    state,
    defaultState = 'listening',
    onStateChange,
    text = 'Something funny to watch',
    pendingText = 'with the kids tonight',
    onSearch,
    listeningTitle = 'Listening',
    pausedTitle = 'Paused',
    nothingHeardTitle = 'Didn’t catch that',
    hint = 'Say a title, an actor or a mood',
    retryHint = 'Tap the microphone and try again',
    searchLabel = 'Search',
    pauseAriaLabel = 'Pause listening',
    resumeAriaLabel = 'Start listening',
    spacingTop = 4,
    spacingBottom = 8,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Medium',
    className = '',
    ariaLabelledBy,
}: CandidateVoiceListeningProps) => {
    const [localState, setLocalState] = useState<VoiceListeningState>(defaultState);
    const statusId = useId();
    const current = state ?? localState;
    const listening = current === 'listening';
    const heard = current !== 'nothingHeard';
    const confirmed = heard ? text.trim() : '';
    const pending = heard ? pendingText.trim() : '';
    const query = [confirmed, pending].filter(Boolean).join(' ');
    const statusTitle: Record<VoiceListeningState, string> = {
        listening: listeningTitle,
        paused: pausedTitle,
        nothingHeard: nothingHeardTitle,
    };

    const toggleListening = () => {
        const next = NEXT_STATE[current];
        if (state === undefined) setLocalState(next);
        onStateChange?.(next);
    };

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            ariaLabelledBy={ariaLabelledBy ?? statusId}
            className={`flex min-h-search-panel-viewport flex-col font-sans text-text-base-primary *:min-w-0 *:flex-1 ${className}`}
        >
            <div className="flex min-w-0 flex-1 flex-col gap-3">
                <p id={statusId} role="status" className="m-0 text-body-l font-medium text-text-base-secondary">
                    {statusTitle[current]}
                </p>
                <p aria-live="polite" aria-atomic="true" className="m-0 text-title-l font-bold wrap-anywhere">
                    {query ? (
                        <>
                            {confirmed}
                            {confirmed && pending ? ' ' : ''}
                            {pending && <span className="text-text-base-tertiary">{pending}</span>}
                        </>
                    ) : (
                        <span className="text-text-base-secondary">{heard ? hint : retryHint}</span>
                    )}
                </p>
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-center">
                <Waveform level={listening ? (query ? 1 : QUIET_LEVEL) : 0} />
            </div>
            <div className="flex min-w-0 flex-col items-center gap-2">
                <div className="relative">
                    <MicrophoneGlow active={listening} />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Button
                            style={MICROPHONE_STYLE[current]}
                            size={64}
                            rounding="pill"
                            paddingX="empty"
                            assetOnly
                            assetSize="large"
                            ariaLabel={listening ? pauseAriaLabel : resumeAriaLabel}
                            onClick={toggleListening}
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
                <div className="w-full">
                    <Button
                        style="white"
                        size={56}
                        fullWidth
                        label={searchLabel}
                        disabled={!query}
                        onClick={() => {
                            if (query) onSearch?.(query);
                        }}
                    />
                </div>
            </div>
        </Section>
    );
};

export const candidateVoiceListeningMeta = {
    state: { hidden: true },
    defaultState: { label: 'State' },
    onStateChange: { hidden: true },
    text: { hideable: true, label: 'Confirmed text' },
    pendingText: { hideable: true, label: 'Uncertain text' },
    onSearch: { hidden: true },
    listeningTitle: { label: 'Status · listening' },
    pausedTitle: { label: 'Status · paused' },
    nothingHeardTitle: { label: 'Status · nothing heard' },
    pauseAriaLabel: { hidden: true },
    resumeAriaLabel: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateVoiceListeningProps>;

export const candidateVoiceListeningVariants = [
    {
        name: 'Text arriving',
        element: <CandidateVoiceListening text="Something funny to watch" pendingText="with the kids tonight" />,
    },
    { name: 'No text yet', element: <CandidateVoiceListening text="" pendingText="" /> },
    {
        name: 'Paused',
        element: (
            <CandidateVoiceListening defaultState="paused" text="Something funny to watch with the kids" pendingText="" />
        ),
    },
    {
        name: 'Nothing heard',
        element: <CandidateVoiceListening defaultState="nothingHeard" text="" pendingText="" />,
    },
] satisfies ComponentVariants;

const PreviewStage = ({ label, children }: { label: Text; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <p className="m-0 text-body font-medium text-text-base-secondary">{label}</p>
        <div className="w-search-panel-preview max-w-full min-w-0 overflow-hidden rounded-lg bg-surface-base-page">
            {children}
        </div>
    </div>
);

const DEMO_WORDS = 'A detective series set in winter with a slow and tense story'.split(' ');

const Preview = () => {
    const [state, setState] = useState<VoiceListeningState>('listening');
    const [count, setCount] = useState(0);
    const [action, setAction] = useState('');

    // Preview only: words arrive one by one, the last two stay uncertain until the phrase ends.
    useEffect(() => {
        if (state !== 'listening') return;
        const timer = setInterval(() => setCount((value) => Math.min(value + 1, DEMO_WORDS.length + 2)), 600);
        return () => clearInterval(timer);
    }, [state]);

    const confirmedCount = Math.max(0, count - 2);

    return (
        <div className="flex flex-col gap-8 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <PreviewStage label="Live · words arrive, the microphone pauses and resumes">
                <CandidateVoiceListening
                    state={state}
                    onStateChange={setState}
                    text={DEMO_WORDS.slice(0, confirmedCount).join(' ')}
                    pendingText={DEMO_WORDS.slice(confirmedCount, count).join(' ')}
                    onSearch={(text) => setAction(`Search: ${text}`)}
                />
            </PreviewStage>
            <p role="status" className="m-0 text-body font-medium text-text-base-secondary">
                {action || 'Tap Search to see the reported text'}
            </p>
            <PreviewStage label="Listening · no text yet">
                <CandidateVoiceListening text="" pendingText="" />
            </PreviewStage>
            <PreviewStage label="Listening · text arriving">
                <CandidateVoiceListening />
            </PreviewStage>
            <PreviewStage label="Paused">
                <CandidateVoiceListening defaultState="paused" text="Something funny to watch with the kids" pendingText="" />
            </PreviewStage>
            <PreviewStage label="Nothing heard">
                <CandidateVoiceListening defaultState="nothingHeard" text="" pendingText="" />
            </PreviewStage>
        </div>
    );
};

export { CandidateVoiceListening };
export { Preview as CandidateVoiceListeningPreview };
