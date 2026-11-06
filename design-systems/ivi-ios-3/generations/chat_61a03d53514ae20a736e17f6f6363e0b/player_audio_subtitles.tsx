import React, { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { QualityIcon } from '@ds/components/QualityIcon';
import { BlockHeader } from '@ds/components/BlockHeader';
import { SimpleTile } from '@ds/components/SimpleTile';
import { PlayerIcon } from '@ds/components/PlayerIcon';

type AudioId = 'ru_original' | 'ru_lostfilm' | 'ru_hdrezka' | 'en_original';
type SubsId = 'off' | 'ru' | 'en' | 'en_sdh';
type SubSize = 'small' | 'medium' | 'large';
type SubStyle = 'classic' | 'outlined' | 'plate';

const SIZE_CLASS: Record<SubSize, string> = {
  small: 'text-callout',
  medium: 'text-body-l',
  large: 'text-subtitle',
};

const STYLE_CLASS: Record<SubStyle, string> = {
  classic: 'font-medium text-text-base-primary',
  outlined: 'font-bold text-text-base-primary-strong',
  plate: 'font-medium text-text-base-primary bg-scrim-base-soft rounded-sm px-2 py-0.5',
};

/**
 * ## Page: Player — Audio & subtitles sheet
 * A paused, dimmed player behind a sheet for choosing the audio track, subtitles,
 * subtitle size and subtitle style.
 */
function PlayerAudioSubtitlesScreen() {
  const [audio, setAudio] = useState<AudioId>('ru_original');
  const [subs, setSubs] = useState<SubsId>('en');
  const [size, setSize] = useState<SubSize>('medium');
  const [subStyle, setSubStyle] = useState<SubStyle>('classic');

  const check = <SymbolIcon name="check" size={20} />;

  return (
    <>
      <Sticky side="top">
        <StatusBar surface="transparent" />
      </Sticky>

      <div className="fixed inset-0 bg-surface-base-fullscreen" aria-hidden="true">
        <div className="flex h-full items-center justify-center">
          <PlayerIcon name="play" />
        </div>
        <div className="absolute inset-0 bg-scrim-base-soft" />
      </div>

      <div className="relative mt-16 rounded-t-lg bg-surface-base-modal pb-12 pt-2">
        <div className="mx-auto h-1 w-10 rounded-full bg-surface-base-selected" />

        <div className="flex items-center justify-between px-4 pb-2 pt-4">
          <h2 className="font-sans text-subtitle font-bold text-text-base-primary">Audio &amp; subtitles</h2>
          <button
            type="button"
            aria-label="Close"
            className="flex size-8 items-center justify-center rounded-full bg-surface-base-plate"
          >
            <SymbolIcon name="close" size={20} />
          </button>
        </div>

        <div className="px-4">
          <CellGroup title="Audio" appearance="plate" spacingTop={4} spacingBottom={2}>
            <Cell size="regular" style="transparent" title="Russian" subtitle="Original"
              actionType="empty" onAction={() => setAudio('ru_original')}
              trailingView={audio === 'ru_original' ? check : undefined} />
            <Cell size="regular" style="transparent" title="Russian" subtitle="LostFilm"
              actionType="empty" onAction={() => setAudio('ru_lostfilm')}
              trailingView={audio === 'ru_lostfilm' ? check : undefined} />
            <Cell size="regular" style="transparent" title="Russian" subtitle="HDrezka Studio"
              actionType="empty" onAction={() => setAudio('ru_hdrezka')}
              trailingView={audio === 'ru_hdrezka' ? check : undefined} />
            <Cell size="regular" style="transparent" title="English" subtitle="Original"
              actionType="empty" onAction={() => setAudio('en_original')}
              trailingView={audio === 'en_original' ? check : <QualityIcon name="5_1" size={32} />} />
          </CellGroup>

          <CellGroup title="Subtitles" appearance="plate" spacingTop={4} spacingBottom={2}>
            <Cell size="medium" style="transparent" title="Off" actionType="empty"
              onAction={() => setSubs('off')} trailingView={subs === 'off' ? check : undefined} />
            <Cell size="medium" style="transparent" title="Russian" actionType="empty"
              onAction={() => setSubs('ru')} trailingView={subs === 'ru' ? check : undefined} />
            <Cell size="medium" style="transparent" title="English" actionType="empty"
              onAction={() => setSubs('en')} trailingView={subs === 'en' ? check : undefined} />
            <Cell size="medium" style="transparent" title="English (SDH)" actionType="empty"
              onAction={() => setSubs('en_sdh')} trailingView={subs === 'en_sdh' ? check : undefined} />
          </CellGroup>
        </div>

        <div className="flex flex-col gap-3 px-4 pt-4">
          <BlockHeader header="Subtitle size" size="group" />
          <div className="flex flex-wrap gap-2">
            <SimpleTile label="Small" showIcon={false} status={size === 'small' ? 'selected' : 'idle'} onClick={() => setSize('small')} />
            <SimpleTile label="Medium" showIcon={false} status={size === 'medium' ? 'selected' : 'idle'} onClick={() => setSize('medium')} />
            <SimpleTile label="Large" showIcon={false} status={size === 'large' ? 'selected' : 'idle'} onClick={() => setSize('large')} />
          </div>

          <BlockHeader header="Subtitle style" size="group" />
          <div className="flex flex-wrap gap-2">
            <SimpleTile label="Classic" showIcon={false} status={subStyle === 'classic' ? 'selected' : 'idle'} onClick={() => setSubStyle('classic')} />
            <SimpleTile label="Outlined" showIcon={false} status={subStyle === 'outlined' ? 'selected' : 'idle'} onClick={() => setSubStyle('outlined')} />
            <SimpleTile label="On a plate" showIcon={false} status={subStyle === 'plate' ? 'selected' : 'idle'} onClick={() => setSubStyle('plate')} />
          </div>

          <div className="mt-2 flex items-center justify-center rounded-md bg-surface-player-primary px-4 py-6">
            <span className={['font-sans', SIZE_CLASS[size], STYLE_CLASS[subStyle]].join(' ')}>
              Where were you last night?
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

export default PlayerAudioSubtitlesScreen;
export { PlayerAudioSubtitlesScreen };
