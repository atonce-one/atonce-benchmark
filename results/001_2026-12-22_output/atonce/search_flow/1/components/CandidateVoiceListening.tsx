import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Section } from '@ds/components/Section';
import type { Color, ComponentVariants, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type VoiceListeningState = 'waiting' | 'listening' | 'paused';
type VoiceListeningGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
type VoiceListeningFill = 'viewport' | 'section';

type CandidateVoiceListeningProps = {
    text?: Multiline;
    uncertainText?: Text;
    prompt?: Multiline;
    listening?: boolean;
    defaultListening?: boolean;
    onListeningChange?: (listening: boolean) => void;
    waitingStatus?: Text;
    listeningStatus?: Text;
    pausedStatus?: Text;
    pauseLabel?: Text;
    resumeLabel?: Text;
    fill?: VoiceListeningFill;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: VoiceListeningGap;
    className?: Text;
    ariaLabelledBy?: Text;
};

// The section gap is repeated between the text, the waveform and the microphone.
const GAP_CLASS: Record<VoiceListeningGap, string> = {
    None: 'gap-0',
    Joined: 'gap-0.5',
    Tight: 'gap-2',
    Small: 'gap-3',
    Medium: 'gap-4',
    Wide: 'gap-5',
};

const WAVE_COLOR_CLASS: Record<VoiceListeningState, string> = {
    waiting: 'text-text-brand-primary',
    listening: 'text-text-brand-primary',
    paused: 'text-text-base-tertiary',
};

const WAVE_AMPLITUDE: Record<VoiceListeningState, number> = { waiting: 0.3, listening: 1, paused: 0 };

// Waveform geometry in viewBox units; one unit is about one pixel on a 393px screen.
const BAR_COUNT = 45;
const BAR_CENTER = (BAR_COUNT - 1) / 2;
const BAR_WIDTH = 4;
const BAR_STEP = 8;
const WAVE_WIDTH = (BAR_COUNT - 1) * BAR_STEP + BAR_WIDTH;
const WAVE_HEIGHT = 112;
// The moment of the simulation shown as the static shape.
const STATIC_TIME = 0.7;

const BAR_INDEXES = Array.from({ length: BAR_COUNT }, (_, index) => index);

// Stage height limits: the microphone stays reachable on short screens, and tall frames do not stretch forever.
const STAGE_MIN = 320;
const STAGE_MAX = 1400;
const STAGE_SECTION = 480;
const STAGE_INITIAL = 640;

// Height of one bar. The shape depends on the distance from the centre, so both halves mirror each other.
const getBarHeight = (index: number, time: number, amplitude: number) => {
    const distance = Math.abs(index - BAR_CENTER);
    const envelope = 0.15 + 0.85 * Math.max(0, Math.cos((distance / BAR_CENTER) * (Math.PI / 2))) ** 1.3;
    const ripple =
        0.5 +
        0.5 *
            (0.5 * Math.sin(distance * 0.9 - time * 5.2) +
                0.3 * Math.sin(distance * 1.7 + time * 3.1) +
                0.2 * Math.sin(distance * 0.45 - time * 7.3));
    const speech = 0.72 + 0.28 * Math.sin(time * 2.3) * Math.sin(time * 1.1 + 0.6);
    const level = envelope * (0.2 + 0.8 * ripple) * speech * amplitude;
    return Math.round((BAR_WIDTH + level * (WAVE_HEIGHT - BAR_WIDTH)) * 100) / 100;
};

// The simulated waveform. Bars are moved through SVG attributes, outside React renders.
const Waveform = ({ state }: { state: VoiceListeningState }) => {
    const bars = useRef<(SVGRectElement | null)[]>([]);
    const amplitude = useRef(WAVE_AMPLITUDE[state]);
    const time = useRef(STATIC_TIME);
    // Fixed after the first render, so React never overwrites a bar that is in motion.
    const [initialHeights] = useState(() =>
        BAR_INDEXES.map((index) => getBarHeight(index, STATIC_TIME, WAVE_AMPLITUDE[state])),
    );

    useEffect(() => {
        const target = WAVE_AMPLITUDE[state];
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let frame = 0;
        let previous = 0;

        const draw = () => {
            bars.current.forEach((bar, index) => {
                if (!bar) return;
                const height = getBarHeight(index, time.current, amplitude.current);
                bar.setAttribute('height', String(height));
                bar.setAttribute('y', String((WAVE_HEIGHT - height) / 2));
            });
        };

        const tick = (now: number) => {
            const delta = previous ? Math.min((now - previous) / 1000, 0.05) : 0;
            previous = now;
            time.current += delta;
            amplitude.current += (target - amplitude.current) * Math.min(1, delta * 8);
            if (target === 0 && amplitude.current < 0.004) {
                amplitude.current = 0;
                draw();
                return;
            }
            draw();
            frame = window.requestAnimationFrame(tick);
        };

        const start = () => {
            window.cancelAnimationFrame(frame);
            previous = 0;
            if (reducedMotion.matches) {
                amplitude.current = target;
                time.current = STATIC_TIME;
                draw();
                return;
            }
            frame = window.requestAnimationFrame(tick);
        };

        start();
        reducedMotion.addEventListener('change', start);
        return () => {
            window.cancelAnimationFrame(frame);
            reducedMotion.removeEventListener('change', start);
        };
    }, [state]);

    return (
        <svg
            viewBox={`0 0 ${WAVE_WIDTH} ${WAVE_HEIGHT}`}
            width="100%"
            height={WAVE_HEIGHT}
            fill="none"
            aria-hidden="true"
            focusable="false"
            className={`block flex-none transition-colors ${WAVE_COLOR_CLASS[state]}`}
        >
            {BAR_INDEXES.map((index) => (
                <rect
                    key={index}
                    ref={(node) => {
                        bars.current[index] = node;
                    }}
                    x={index * BAR_STEP}
                    y={(WAVE_HEIGHT - initialHeights[index]) / 2}
                    width={BAR_WIDTH}
                    height={initialHeights[index]}
                    rx={BAR_WIDTH / 2}
                    fill="currentColor"
                />
            ))}
        </svg>
    );
};

// Height left for the stage between the bars. `Sticky` reports a bar as padding on the page parent.
const useStageHeight = (stageRef: RefObject<HTMLDivElement | null>, fill: VoiceListeningFill) => {
    const [height, setHeight] = useState(STAGE_INITIAL);

    useLayoutEffect(() => {
        const stage = stageRef.current;
        const section = stage?.closest('section');
        if (fill !== 'viewport' || !stage || !section) return;

        const measure = () => {
            const stageRect = stage.getBoundingClientRect();
            const top = stageRect.top + window.scrollY;
            let below = section.getBoundingClientRect().bottom - stageRect.bottom;
            for (let node = section.parentElement; node; node = node.parentElement) {
                below += parseFloat(window.getComputedStyle(node).paddingBottom) || 0;
            }
            const available = Math.floor(window.innerHeight - top - below);
            setHeight(Math.min(STAGE_MAX, Math.max(STAGE_MIN, available)));
        };

        measure();
        const observer = new MutationObserver(measure);
        for (let node = section.parentElement; node; node = node.parentElement) {
            observer.observe(node, { attributes: true, attributeFilter: ['style', 'class'] });
        }
        window.addEventListener('resize', measure);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', measure);
        };
    }, [stageRef, fill]);

    return fill === 'viewport' ? height : STAGE_SECTION;
};

/**
 * Section. The voice search listening block: a status, the recognised text, a moving waveform and a round microphone; not a search field and not a player.
 * It fills the height between the pinned bars, so it is the only body block of the voice search screen. The microphone
 * pauses and resumes. The waveform is a visual simulation drawn from raw SVG, because the system has no waveform component.
 * Copy one of these:
 * - Listening — <CandidateVoiceListening text="A detective series set in" uncertainText="Saint Petersburg" />.
 * - Waiting for speech — <CandidateVoiceListening text="" uncertainText="" />.
 * - Paused — <CandidateVoiceListening text="A detective series set in" uncertainText="Saint Petersburg" defaultListening={false} />.
 * - Inside a taller page — <CandidateVoiceListening fill="section" />.
 * @labels ivi, section, candidate
 */
const CandidateVoiceListening = ({
    text = 'A detective series set in',
    uncertainText = 'Saint Petersburg',
    prompt = 'Say a title, an actor or what you feel like watching',
    listening,
    defaultListening = true,
    onListeningChange,
    waitingStatus = 'Waiting for you to speak',
    listeningStatus = 'Listening',
    pausedStatus = 'Paused. Tap the mic to resume',
    pauseLabel = 'Pause listening',
    resumeLabel = 'Resume listening',
    fill = 'viewport',
    spacingTop = 4,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Wide',
    className = '',
    ariaLabelledBy,
}: CandidateVoiceListeningProps) => {
    const [localListening, setLocalListening] = useState(defaultListening);
    const stageRef = useRef<HTMLDivElement>(null);
    const transcriptRef = useRef<HTMLDivElement>(null);
    const stageHeight = useStageHeight(stageRef, fill);

    const active = listening !== undefined ? listening : localListening;
    const settledWords = text.trim();
    const uncertainWords = uncertainText.trim();
    const hasWords = Boolean(settledWords || uncertainWords);
    const state: VoiceListeningState = !active ? 'paused' : hasWords ? 'listening' : 'waiting';
    const status: Record<VoiceListeningState, string> = {
        waiting: waitingStatus,
        listening: listeningStatus,
        paused: pausedStatus,
    };

    // A long phrase scrolls inside its own area; the newest words stay in view.
    useEffect(() => {
        const transcript = transcriptRef.current;
        if (transcript) transcript.scrollTop = transcript.scrollHeight;
    }, [settledWords, uncertainWords, stageHeight]);

    const toggleListening = () => {
        if (listening === undefined) setLocalListening(!active);
        onListeningChange?.(!active);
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
            <div ref={stageRef} className="relative flex w-full">
                {/* An empty strut holds the measured height; the content is laid out over it and cannot grow past it. */}
                <svg width={1} height={stageHeight} fill="none" aria-hidden="true" focusable="false" className="block flex-none" />
                <div className={`absolute inset-0 flex flex-col items-center justify-center text-center ${GAP_CLASS[gap]}`}>
                    <div className="mb-5 flex min-h-0 w-full flex-col items-center gap-3">
                        <p role="status" className="m-0 flex-none text-body font-medium text-text-base-secondary">
                            {status[state]}
                        </p>
                        <div
                            ref={transcriptRef}
                            className="min-h-0 w-full overflow-y-auto overscroll-y-contain scrollbar-none"
                        >
                            <p
                                aria-live="polite"
                                aria-atomic="true"
                                className={`m-0 text-title-l font-bold text-balance wrap-anywhere ${hasWords ? 'text-text-base-primary' : 'text-text-base-tertiary'}`}
                            >
                                {hasWords ? (
                                    <>
                                        {settledWords}
                                        {settledWords && uncertainWords ? ' ' : ''}
                                        {uncertainWords && <span className="text-text-base-tertiary">{uncertainWords}</span>}
                                    </>
                                ) : (
                                    prompt
                                )}
                            </p>
                        </div>
                    </div>
                    <Waveform state={state} />
                    <div className="mt-5 flex size-16 flex-none">
                        <Button
                            style={active ? 'primary' : 'secondaryOverlay'}
                            size={64}
                            rounding="pill"
                            paddingX="empty"
                            fullWidth
                            assetOnly
                            assetSize="large"
                            ariaLabel={active ? pauseLabel : resumeLabel}
                            onClick={toggleListening}
                            leftSide={
                                <DefaultIcon
                                    name={active ? 'voice_search_solid' : 'voice_search'}
                                    size={32}
                                    color="currentColor"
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
    text: { hideable: true, label: 'Recognised text' },
    uncertainText: { hideable: true, label: 'Uncertain words' },
    listening: { hidden: true },
    defaultListening: { label: 'Listening' },
    onListeningChange: { hidden: true },
    pauseLabel: { hidden: true },
    resumeLabel: { hidden: true },
    fill: { label: 'Height' },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateVoiceListeningProps>;

export const candidateVoiceListeningVariants = [
    {
        name: 'Listening',
        element: <CandidateVoiceListening text="A detective series set in" uncertainText="Saint Petersburg" />,
    },
    { name: 'Waiting for speech', element: <CandidateVoiceListening text="" uncertainText="" /> },
    {
        name: 'Paused',
        element: (
            <CandidateVoiceListening
                text="A detective series set in"
                uncertainText="Saint Petersburg"
                defaultListening={false}
            />
        ),
    },
    {
        name: 'Long phrase',
        element: (
            <CandidateVoiceListening
                text="Find me a light comedy for tonight, something the whole family can watch, not longer than two hours, and"
                uncertainText="preferably about the New Year"
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewLabel = ({ children }: { children: ReactNode }) => (
    <p className="m-0 text-body font-medium text-text-base-secondary">{children}</p>
);

const STAGE_CLASS = 'min-w-0 max-w-full overflow-hidden rounded-lg bg-surface-base-page';

const PREVIEW_STEPS = [
    { text: '', uncertainText: '' },
    { text: '', uncertainText: 'A detective' },
    { text: 'A detective series', uncertainText: 'set in' },
    { text: 'A detective series set in', uncertainText: 'Saint Petersburg' },
    { text: 'A detective series set in Saint Petersburg', uncertainText: 'with a high rating' },
];

const Preview = () => {
    const [step, setStep] = useState(0);
    const [listening, setListening] = useState(true);
    const phrase = PREVIEW_STEPS[step];
    return (
        <div className="grid gap-6 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <PreviewLabel>Live · add words, tap the microphone to pause and resume</PreviewLabel>
            <div className={STAGE_CLASS}>
                <CandidateVoiceListening
                    fill="section"
                    text={phrase.text}
                    uncertainText={phrase.uncertainText}
                    listening={listening}
                    onListeningChange={setListening}
                />
            </div>
            <Button
                style="secondaryOverlay"
                size={40}
                label={step === PREVIEW_STEPS.length - 1 ? 'Start over' : 'Next words'}
                disabled={!listening}
                onClick={() => setStep((step + 1) % PREVIEW_STEPS.length)}
            />
            <PreviewLabel>Waiting for speech</PreviewLabel>
            <div className={STAGE_CLASS}>
                <CandidateVoiceListening fill="section" text="" uncertainText="" />
            </div>
            <PreviewLabel>Listening</PreviewLabel>
            <div className={STAGE_CLASS}>
                <CandidateVoiceListening fill="section" />
            </div>
            <PreviewLabel>Paused</PreviewLabel>
            <div className={STAGE_CLASS}>
                <CandidateVoiceListening fill="section" defaultListening={false} />
            </div>
            <PreviewLabel>Long phrase</PreviewLabel>
            <div className={STAGE_CLASS}>
                <CandidateVoiceListening
                    fill="section"
                    text="Find me a light comedy for tonight, something the whole family can watch, not longer than two hours, and"
                    uncertainText="preferably about the New Year"
                />
            </div>
        </div>
    );
};

export { CandidateVoiceListening };
export { Preview as CandidateVoiceListeningPreview };
