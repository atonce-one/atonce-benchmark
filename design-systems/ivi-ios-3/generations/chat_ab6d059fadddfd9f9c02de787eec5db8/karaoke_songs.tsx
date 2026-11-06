import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TextBadge } from '@ds/components/TextBadge';
import { Sticky } from '@ds/components/Sticky';

function KaraokeSongs() {
    const [selectedSong, setSelectedSong] = useState<string>('Neon Heart');

    const openSong = (title: string) => {
        setSelectedSong(title);
        window.location.hash = 'karaoke_player';
    };

    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <Navbar
                    surface="opaque"
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Songs"
                    onBackClick={() => window.history.back()}
                />
            </Sticky>
            <CellGroup title="Starlight Avenue · 14 songs" spacingTop={4}>
                <Cell
                    size="regular"
                    style="primary"
                    title="1. Overture Lights"
                    subtitle="2:58"
                    trailingView={<TextBadge size="small" variant="dublin" label="Easy" />}
                    actionType="shevron"
                    onAction={() => openSong('Overture Lights')}
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="2. City of Glass"
                    subtitle="3:20"
                    trailingView={<TextBadge size="small" variant="madrid" label="Medium" />}
                    actionType="shevron"
                    onAction={() => openSong('City of Glass')}
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="3. Neon Heart"
                    subtitle="Now singing · 3:42"
                    trailingView={<TextBadge size="small" variant="hanoi" label="Hard" />}
                    actionType="shevron"
                    onAction={() => openSong('Neon Heart')}
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="4. Rain on Broadway"
                    subtitle="4:05"
                    trailingView={<TextBadge size="small" variant="madrid" label="Medium" />}
                    actionType="shevron"
                    onAction={() => openSong('Rain on Broadway')}
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="5. Curtain Call"
                    subtitle="3:12"
                    trailingView={<TextBadge size="small" variant="dublin" label="Easy" />}
                    actionType="shevron"
                    hasDivider={false}
                    onAction={() => openSong('Curtain Call')}
                />
            </CellGroup>
        </>
    );
}

export { KaraokeSongs };
