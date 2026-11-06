import React, { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Player } from '@ds/components/Player';
import { Section } from '@ds/components/Section';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { QualityIcon } from '@ds/components/QualityIcon';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { BlockHeader } from '@ds/components/BlockHeader';
import { SimpleTile } from '@ds/components/SimpleTile';

/**
 * ## Page: Player — Quality & speed sheet
 * A paused, dimmed player with a bottom sheet for video quality and playback speed.
 */
function PlayerQualitySpeedScreen() {
  const [quality, setQuality] = useState('auto');
  const [speed, setSpeed] = useState('1');

  const check = (value: string) =>
    quality === value ? <SymbolIcon name="check" size={20} /> : undefined;

  return (
    <>
      <Sticky side="top" disableBodyPadding>
        <StatusBar surface="transparent" layout="compact" />
      </Sticky>

      <Player playing={false} progress={42} showBackButton showProgress />

      <div className="fixed inset-0 z-10 bg-scrim-base-soft" aria-hidden="true" />

      <Sticky side="bottom" disableBodyPadding zIndex={20}>
        <div className="relative rounded-t-lg bg-surface-base-modal pt-2 pb-8" role="dialog" aria-label="Quality & speed">
          <div className="flex justify-center pb-3">
            <div className="h-1 w-10 rounded-full bg-border-overlay-medium" />
          </div>
          <div className="flex items-center justify-between px-4 pb-4">
            <span className="text-subtitle font-bold text-text-base-primary">Quality &amp; speed</span>
            <button type="button" aria-label="Close" className="flex size-8 items-center justify-center rounded-full bg-surface-base-plate">
              <SymbolIcon name="close" size={20} />
            </button>
          </div>

          <CellGroup title="Quality" appearance="plate" spacingTop={0} spacingBottom={6}>
            <Cell size="regular" style="primary" title="Auto" subtitle="Recommended · adapts to your connection" trailingView={check('auto')} onAction={() => setQuality('auto')} hasDivider />
            <Cell size="medium" style="primary" title="4K HDR" leftSideType="icon" iconSize={32}
              leftSide={<QualityIcon name="4k" size={32} />}
              trailingView={<span className="flex items-center gap-2"><QualityIcon name="hdr" size={32} />{check('4k')}</span>}
              onAction={() => setQuality('4k')} hasDivider />
            <Cell size="medium" style="primary" title="1080p" leftSideType="icon" iconSize={32}
              leftSide={<QualityIcon name="1080" size={32} />}
              trailingView={check('1080')} onAction={() => setQuality('1080')} hasDivider />
            <Cell size="medium" style="primary" title="720p" leftSideType="icon" iconSize={32}
              leftSide={<QualityIcon name="720" size={32} />}
              trailingView={check('720')} onAction={() => setQuality('720')} hasDivider />
            <Cell size="medium" style="primary" title="480p" trailingView={check('480')} onAction={() => setQuality('480')} hasDivider />
            <Cell size="medium" style="primary" title="Data saver" trailingView={check('saver')} onAction={() => setQuality('saver')} />
          </CellGroup>

          <Section gap="Medium" spacingTop={0} spacingBottom={0}>
            <BlockHeader header="Playback speed" size="group" />
            <div className="flex gap-2 overflow-x-auto">
              <SimpleTile label="0.5×" status={speed === '0.5' ? 'selected' : 'idle'} onClick={() => setSpeed('0.5')} />
              <SimpleTile label="0.75×" status={speed === '0.75' ? 'selected' : 'idle'} onClick={() => setSpeed('0.75')} />
              <SimpleTile label="1× normal" status={speed === '1' ? 'selected' : 'idle'} onClick={() => setSpeed('1')} />
              <SimpleTile label="1.25×" status={speed === '1.25' ? 'selected' : 'idle'} onClick={() => setSpeed('1.25')} />
              <SimpleTile label="1.5×" status={speed === '1.5' ? 'selected' : 'idle'} onClick={() => setSpeed('1.5')} />
              <SimpleTile label="2×" status={speed === '2' ? 'selected' : 'idle'} onClick={() => setSpeed('2')} />
            </div>
          </Section>
        </div>
      </Sticky>
    </>
  );
}

export default PlayerQualitySpeedScreen;
export { PlayerQualitySpeedScreen };
