import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Player } from '@ds/components/Player';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { CandidateSubtitleOverlay } from './components/CandidateSubtitleOverlay';
import { CandidateSubtitleColourPicker } from './components/CandidateSubtitleColourPicker';

type SubtitleSize = 'small' | 'medium' | 'large' | 'xlarge';
type SubtitleFont = 'default' | 'serif' | 'mono' | 'rounded';
type SubtitleBackground = 'none' | 'semi' | 'solid';
type SubtitleColour = 'white' | 'yellow' | 'cyan' | 'green';

const SIZES: SubtitleSize[] = ['small', 'medium', 'large', 'xlarge'];
const FONTS: SubtitleFont[] = ['default', 'serif', 'mono', 'rounded'];
const BACKGROUNDS: SubtitleBackground[] = ['none', 'semi', 'solid'];

function SubtitleStyleEditorScreen() {
    const [size, setSize] = useState<SubtitleSize>('medium');
    const [font, setFont] = useState<SubtitleFont>('default');
    const [background, setBackground] = useState<SubtitleBackground>('semi');
    const [colour, setColour] = useState<SubtitleColour>('white');

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="opaque" showBackButton showTitle title="Subtitle style" />
            </Sticky>

            <Player
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_da9efacb5510414ca2971191583294ce/content"
                showBadge={false}
                showVolumeButton={false}
                showProgress={false}
                autoPlay={false}
            >
                <CandidateSubtitleOverlay
                    className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-end px-8 pb-10"
                    text="Where were you last night?"
                    size={size}
                    font={font}
                    background={background}
                    color={colour}
                />
            </Player>

            <Section gap="Small" spacingTop={6} spacingBottom={2}>
                <BlockHeader header="Size" size="section" arrowMode="none" />
            </Section>
            <CategoryTabs
                spacingBottom={4}
                onItemClick={(index) => setSize(SIZES[index] ?? 'medium')}
                items={[
                    { label: 'Small', showIcon: false, status: size === 'small' ? 'selected' : 'idle' },
                    { label: 'Medium', showIcon: false, status: size === 'medium' ? 'selected' : 'idle' },
                    { label: 'Large', showIcon: false, status: size === 'large' ? 'selected' : 'idle' },
                    { label: 'Extra large', showIcon: false, status: size === 'xlarge' ? 'selected' : 'idle' },
                ]}
            />

            <Section gap="Small" spacingBottom={2}>
                <BlockHeader header="Font" size="section" arrowMode="none" />
            </Section>
            <CategoryTabs
                spacingBottom={4}
                onItemClick={(index) => setFont(FONTS[index] ?? 'default')}
                items={[
                    { label: 'Default', showIcon: false, status: font === 'default' ? 'selected' : 'idle' },
                    { label: 'Serif', showIcon: false, status: font === 'serif' ? 'selected' : 'idle' },
                    { label: 'Monospace', showIcon: false, status: font === 'mono' ? 'selected' : 'idle' },
                    { label: 'Rounded', showIcon: false, status: font === 'rounded' ? 'selected' : 'idle' },
                ]}
            />

            <Section gap="Small" spacingBottom={2}>
                <BlockHeader header="Background" size="section" arrowMode="none" />
            </Section>
            <CategoryTabs
                spacingBottom={4}
                onItemClick={(index) => setBackground(BACKGROUNDS[index] ?? 'semi')}
                items={[
                    { label: 'None', showIcon: false, status: background === 'none' ? 'selected' : 'idle' },
                    { label: 'Semi-transparent', showIcon: false, status: background === 'semi' ? 'selected' : 'idle' },
                    { label: 'Solid', showIcon: false, status: background === 'solid' ? 'selected' : 'idle' },
                ]}
            />

            <CandidateSubtitleColourPicker
                title="Colour"
                value={colour}
                onChange={setColour}
                spacingBottom={8}
                options={[
                    { value: 'white', label: 'White' },
                    { value: 'yellow', label: 'Yellow' },
                    { value: 'cyan', label: 'Cyan' },
                    { value: 'green', label: 'Green' },
                ]}
            />
        </>
    );
}

export { SubtitleStyleEditorScreen };
