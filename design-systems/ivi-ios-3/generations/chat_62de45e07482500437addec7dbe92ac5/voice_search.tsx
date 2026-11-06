import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { CandidateVoiceWaveform } from './components/CandidateVoiceWaveform';

/**
 * ## Page: Search — voice listening
 *
 * Overlay listening state: close control, live recognised text, waveform and a mic button to stop.
 */
function VoiceSearchScreen() {
    return (
        <>
            <Sticky side="top" zIndex={20}>
                <Navbar
                    showStatusBar
                    showNavigation
                    showBackButton={false}
                    showTitle={false}
                    showExtraButton
                    extraButtonIcon="close"
                    surface="transparent"
                    onExtraClick={() => undefined}
                />
            </Sticky>
            <Section spacingTop={12} spacingBottom={8} gap="Small">
                <p className="text-callout font-medium text-text-base-tertiary">Listening…</p>
                <p className="text-title-m font-bold text-text-base-primary">
                    Sci‑fi films with <span className="text-text-base-tertiary">Timothée…</span>
                </p>
            </Section>
            <Section spacingTop={4} spacingBottom={8}>
                <div className="flex w-full justify-center">
                    <CandidateVoiceWaveform />
                </div>
            </Section>
            <Section spacingTop={8} spacingBottom={12}>
                <div className="flex w-full flex-col items-center gap-4">
                    <Button
                        style="primary"
                        size={64}
                        rounding="pill"
                        iconMode="onlyIcon"
                        icon={<DefaultIcon name="voice_search_solid" size={32} />}
                        ariaLabel="Stop listening"
                        onClick={() => undefined}
                    />
                    <p className="text-caption text-text-base-tertiary">Try: ‘comedies for the weekend’</p>
                </div>
            </Section>
        </>
    );
}

export { VoiceSearchScreen };
