import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import type { ReactNode, RefObject } from 'react';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Section } from '@ds/components/Section';
import type { Color, ComponentVariants, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type CandidateVoiceListeningProps = {
    listening?: boolean;
    confirmedText?: Multiline;
    partialText?: Multiline;
    placeholder?: Multiline;
    listeningStatus?: Text;
    pausedStatus?: Text;
    pauseLabel?: Text;
    resumeLabel?: Text;
    onChange?: (listening: boolean) => void;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

// Waveform geometry, in SVG units: 51 bars across the 361 px content column of a 393 px screen.
const WAVE_WIDTH = 361;
const WAVE_HEIGHT = 128;
const BAR_WIDTH = 3;
const BAR_PITCH = 7;
const BAR_COUNT = 51;
const BAR_MIDDLE = (BAR_COUNT - 1) / 2;
const WAVE_INSET = (WAVE_WIDTH - (BAR_COUNT - 1) * BAR_PITCH - BAR_WIDTH) / 2;
const BARS = Array.from({ length: BAR_COUNT }, (_, index) => index);

const GLOW_SIZE = 176;

// The moment of the wave drawn at first paint and kept when reduced motion is requested.
const STILL_TIME = 2.4;

// Six empty lines in the recognised-text style: they hold the slot so the wave and the button never move.
const RESERVED_LINES = Array.from({ length: 6 }, () => '\u00A0').join('\n');

const distanceFromMiddle = (index: number) => (index - BAR_MIDDLE) / BAR_MIDDLE;

const barOpacity = (index: number) =>
    Math.max(0.08, Math.cos((distanceFromMiddle(index) * Math.PI) / 2)).toFixed(2);

// gain 0 is the flat line, gain 1 is the full voice level.
const barHeight = (index: number, gain: number, time: number) => {
    const distance = distanceFromMiddle(index);
    const envelope = Math.exp(-3.2 * distance * distance);
    const outward = Math.sin(time * 6.2 - Math.abs(index - BAR_MIDDLE) * 0.55);
    const jitter = Math.sin(time * 4.7 + index * 1.7);
    const flicker = Math.sin(time * 8.9 - index * 2.3);
    const ripple = outward * 0.4 + jitter * 0.38 + flicker * 0.22;
    const loudness = 0.8 + 0.2 * Math.sin(time * 1.9) * Math.sin(time * 0.7 + 1);
    const level = envelope * loudness * (0.62 + 0.38 * ripple);
    return BAR_WIDTH + (WAVE_HEIGHT - BAR_WIDTH) * level * gain;
};

const barAttributes = (index: number, gain: number, time: number) => {
    const height = barHeight(index, gain, time);
    return { y: ((WAVE_HEIGHT - height) / 2).toFixed(2), height: height.toFixed(2) };
};

const glowAttributes = (gain: number, time: number) => {
    const pulse = 0.5 + 0.5 * Math.sin(time * 2.8);
    return {
        opacity: (gain * (0.6 + 0.4 * pulse)).toFixed(3),
        transform: `scale(${(0.86 + 0.14 * pulse).toFixed(3)})`,
    };
};

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const subscribeToReducedMotion = (notify: () => void) => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    query.addEventListener('change', notify);
    return () => query.removeEventListener('change', notify);
};

const useReducedMotion = () =>
    useSyncExternalStore(
        subscribeToReducedMotion,
        () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
        () => false,
    );

// Draws the wave and the glow straight into the SVG, so a frame does not re-render React.
const useVoiceMotion = (
    active: boolean,
    barsRef: RefObject<SVGGElement | null>,
    glowRef: RefObject<SVGGElement | null>,
) => {
    const reducedMotion = useReducedMotion();
    const gainRef = useRef(active ? 1 : 0);
    const timeRef = useRef(STILL_TIME);

    useEffect(() => {
        const target = active ? 1 : 0;
        const draw = () => {
            Array.from(barsRef.current?.children ?? []).forEach((bar, index) => {
                const { y, height } = barAttributes(index, gainRef.current, timeRef.current);
                bar.setAttribute('y', y);
                bar.setAttribute('height', height);
            });
            const glow = glowAttributes(gainRef.current, timeRef.current);
            glowRef.current?.setAttribute('opacity', glow.opacity);
            glowRef.current?.setAttribute('transform', glow.transform);
        };

        if (reducedMotion) {
            gainRef.current = target;
            timeRef.current = STILL_TIME;
            draw();
            return undefined;
        }

        let frame = 0;
        let previous = performance.now();
        const tick = (now: number) => {
            const delta = Math.min(Math.max((now - previous) / 1000, 0), 0.05);
            previous = now;
            timeRef.current += delta;
            gainRef.current += (target - gainRef.current) * (1 - Math.exp(-delta * 7));
            const settled = !active && gainRef.current < 0.004;
            if (settled) gainRef.current = 0;
            draw();
            if (!settled) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [active, reducedMotion, barsRef, glowRef]);
};

/**
 * Section. The voice-search listening block: a status line, the recognised text, a live waveform and a large round microphone button; not a search field and not an audio player.
 * It fills the main area of the voice search screen, under the top bar. Do not add a second microphone button or a SearchPanel next to it.
 * Tapping the microphone pauses and resumes listening. Confirmed words are bright, the uncertain tail is dimmed. The waveform and the glow are drawn from raw SVG, because the design system has no waveform component.
 * Copy one of these:
 * - No words yet — <CandidateVoiceListening confirmedText="" partialText="" />.
 * - Partial text — <CandidateVoiceListening confirmedText="A detective series set in" partialText="snowy Norway" />.
 * - Paused — <CandidateVoiceListening listening={false} confirmedText="A detective series set in snowy Norway" partialText="" />.
 * @labels ivi, section, candidate
 */
const CandidateVoiceListening = ({
    listening = true,
    confirmedText = 'A detective series set in',
    partialText = 'snowy Norway',
    placeholder = 'Say a title, an actor or what you feel like watching',
    listeningStatus = 'Listening',
    pausedStatus = 'Paused. Tap the microphone to continue',
    pauseLabel = 'Pause listening',
    resumeLabel = 'Resume listening',
    onChange,
    spacingTop = 10,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className = '',
    ariaLabelledBy,
}: CandidateVoiceListeningProps) => {
    const [active, setActive] = useState(listening);
    const [previousListening, setPreviousListening] = useState(listening);
    // First-paint geometry stays constant, so React never overwrites the animated attributes.
    const [initialGain] = useState(listening ? 1 : 0);
    const barsRef = useRef<SVGGElement>(null);
    const glowRef = useRef<SVGGElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const id = useId();
    const statusId = `${id}-status`;
    const glowId = `voice-glow-${id.replace(/[^a-zA-Z0-9]/g, '')}`;

    if (listening !== previousListening) {
        setPreviousListening(listening);
        setActive(listening);
    }

    useVoiceMotion(active, barsRef, glowRef);

    // A very long phrase scrolls inside its slot; the newest words stay in view.
    useEffect(() => {
        const slot = textRef.current;
        if (slot) slot.scrollTop = slot.scrollHeight;
    }, [confirmedText, partialText]);

    const toggle = () => {
        const next = !active;
        setActive(next);
        onChange?.(next);
    };

    const hasText = Boolean(confirmedText.trim() || partialText.trim());
    const initialGlow = glowAttributes(initialGain, STILL_TIME);

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={`font-sans text-text-base-primary ${className}`}
            ariaLabelledBy={ariaLabelledBy ?? statusId}
        >
            <div className="flex w-full min-w-0 flex-col gap-6">
                <p id={statusId} role="status" className="m-0 text-center text-body font-medium text-text-base-secondary">
                    {active ? listeningStatus : pausedStatus}
                </p>

                <div className="relative text-center text-title-s font-bold">
                    <div aria-hidden="true" className="whitespace-pre-line">
                        {RESERVED_LINES}
                    </div>
                    <div ref={textRef} className="absolute inset-0 overflow-y-auto scrollbar-none">
                        <p aria-live="polite" aria-atomic="true" className="m-0 wrap-anywhere">
                            {hasText ? (
                                <>
                                    <span className="text-text-base-primary">{confirmedText}</span>
                                    {confirmedText && partialText ? ' ' : ''}
                                    <span className="text-text-base-tertiary">{partialText}</span>
                                </>
                            ) : (
                                <span className="text-text-base-secondary">{placeholder}</span>
                            )}
                        </p>
                    </div>
                </div>

                <svg
                    viewBox={`0 0 ${WAVE_WIDTH} ${WAVE_HEIGHT}`}
                    height={WAVE_HEIGHT}
                    className="block w-full text-text-brand-primary"
                    aria-hidden="true"
                    focusable="false"
                >
                    <g ref={barsRef} fill="currentColor">
                        {BARS.map((index) => {
                            const { y, height } = barAttributes(index, initialGain, STILL_TIME);
                            return (
                                <rect
                                    key={index}
                                    x={WAVE_INSET + index * BAR_PITCH}
                                    y={y}
                                    width={BAR_WIDTH}
                                    height={height}
                                    rx={BAR_WIDTH / 2}
                                    opacity={barOpacity(index)}
                                />
                            );
                        })}
                    </g>
                </svg>

                <div className="relative flex items-center justify-center">
                    <svg
                        viewBox={`${-GLOW_SIZE / 2} ${-GLOW_SIZE / 2} ${GLOW_SIZE} ${GLOW_SIZE}`}
                        width={GLOW_SIZE}
                        height={GLOW_SIZE}
                        className="pointer-events-none block shrink-0 text-text-brand-primary"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <defs>
                            <radialGradient id={glowId} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={GLOW_SIZE / 2}>
                                <stop offset="0.3" stopColor="currentColor" stopOpacity={0.55} />
                                <stop offset="0.6" stopColor="currentColor" stopOpacity={0.2} />
                                <stop offset="1" stopColor="currentColor" stopOpacity={0} />
                            </radialGradient>
                        </defs>
                        <g ref={glowRef} opacity={initialGlow.opacity} transform={initialGlow.transform}>
                            <circle r={GLOW_SIZE / 2} fill={`url(#${glowId})`} />
                            <circle r={48} fill="currentColor" opacity={0.24} />
                        </g>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Button
                            style={active ? 'primary' : 'secondaryOverlay'}
                            size={64}
                            rounding="pill"
                            paddingX="empty"
                            assetOnly
                            assetSize="large"
                            ariaLabel={active ? pauseLabel : resumeLabel}
                            onClick={toggle}
                            leftSide={<DefaultIcon name="voice_search_solid" size={32} color="currentColor" />}
                        />
                    </div>
                </div>
            </div>
        </Section>
    );
};

export const candidateVoiceListeningMeta = {
    confirmedText: { label: 'Confirmed words', hideable: true },
    partialText: { label: 'Uncertain words', hideable: true },
    placeholder: { label: 'Prompt to speak' },
    pauseLabel: { hidden: true },
    resumeLabel: { hidden: true },
    onChange: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateVoiceListeningProps>;

export const candidateVoiceListeningVariants = [
    { name: 'No words yet', element: <CandidateVoiceListening confirmedText="" partialText="" /> },
    {
        name: 'Partial text',
        element: <CandidateVoiceListening confirmedText="A detective series set in" partialText="snowy Norway" />,
    },
    {
        name: 'Long text',
        element: (
            <CandidateVoiceListening
                confirmedText="Something like Interstellar, about space and family, but not too long and with"
                partialText="a happy ending"
            />
        ),
    },
    {
        name: 'Paused',
        element: (
            <CandidateVoiceListening
                listening={false}
                confirmedText="A detective series set in snowy Norway"
                partialText=""
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewLabel = ({ children }: { children: ReactNode }) => (
    <h3 className="m-0 text-body-l font-bold">{children}</h3>
);

const Preview = () => {
    const [listening, setListening] = useState(true);
    return (
        <div className="grid gap-6 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <PreviewLabel>{`Partial text · tap the microphone · ${listening ? 'listening' : 'paused'}`}</PreviewLabel>
            <CandidateVoiceListening
                listening={listening}
                onChange={setListening}
                confirmedText="A detective series set in"
                partialText="snowy Norway"
            />
            <PreviewLabel>No words yet</PreviewLabel>
            <CandidateVoiceListening confirmedText="" partialText="" />
            <PreviewLabel>Long text · the waveform stays in place</PreviewLabel>
            <CandidateVoiceListening
                confirmedText="Something like Interstellar, about space and family, but not too long and with"
                partialText="a happy ending"
            />
            <PreviewLabel>Paused · the text is kept</PreviewLabel>
            <CandidateVoiceListening
                listening={false}
                confirmedText="A detective series set in snowy Norway"
                partialText=""
            />
        </div>
    );
};

export { CandidateVoiceListening };
export { Preview as CandidateVoiceListeningPreview };
