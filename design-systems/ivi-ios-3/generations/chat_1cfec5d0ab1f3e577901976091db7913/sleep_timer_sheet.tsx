import React, { useState } from 'react';
import { Sheet } from '@ds/components/Sheet';
import { Player } from '@ds/components/Player';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { CandidateSleepTimerOptions } from './components/CandidateSleepTimerOptions';

function SleepTimerSheetScreen() {
    const [warmTint, setWarmTint] = useState(true);
    const [quietSound, setQuietSound] = useState(true);
    return (
        <>
            <Sticky side="top">
                <StatusBar layout="compact" surface="transparent" />
            </Sticky>
            <Sheet
                top={
                    <Player
                        variant="series"
                        videoSrc=""
                        posterSrc="/api/v0/assets/by-global-id/gid_asset_da9efacb5510414ca2971191583294ce/content"
                        progress={42}
                        showBackButton={false}
                        showVolumeButton={false}
                        showBadge={false}
                        showProgress={false}
                        className="opacity-40"
                    />
                }
            >
                <CandidateSleepTimerOptions title="Таймер сна" defaultValue="min30" spacingBottom={6} />
                <CellGroup spacingBottom={6}>
                    <Cell
                        title="Тёплый оттенок экрана"
                        actionType="switcher"
                        checked={warmTint}
                        onCheckedChange={setWarmTint}
                        hasDivider
                    />
                    <Cell
                        title="Тихий звук"
                        subtitle="Сжимает громкие сцены"
                        actionType="switcher"
                        checked={quietSound}
                        onCheckedChange={setQuietSound}
                    />
                </CellGroup>
                <Section spacingBottom={6}>
                    <Button style="primary" size={48} label="Готово" fullWidth />
                </Section>
            </Sheet>
        </>
    );
}

export { SleepTimerSheetScreen };
