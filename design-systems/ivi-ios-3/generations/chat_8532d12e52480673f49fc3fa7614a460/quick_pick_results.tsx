import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CandidateTitleSwipeStack } from './components/CandidateTitleSwipeStack';

type PickAge = '0+' | '6+' | '12+' | '16+' | '18+';

const PICKS: { title: string; imageSrc: string; meta: string; age: PickAge; text: string }[] = [
    {
        title: 'Barbie',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content',
        meta: '2023 · Comedy · 1 h 54 min',
        age: '12+',
        text: 'Barbie lives a perfect life in Barbieland until doubts send her and Ken into the real world.',
    },
    {
        title: 'Winter Detective',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_821cf9dd2a4c4e00900a9634f166e693/content',
        meta: '2022 · Comedy mystery · 1 h 32 min',
        age: '12+',
        text: 'A snowed-in village, a missing holiday cake and a retired sleuth who cannot resist one more case.',
    },
    {
        title: 'Winter Detective: Frost Fair',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_9658fbff2f684225b63e6d8d2b9d1873/content',
        meta: '2023 · Comedy mystery · 1 h 28 min',
        age: '12+',
        text: 'The winter fair opens and a prize sleigh vanishes overnight. Friends team up to follow the tracks.',
    },
    {
        title: 'Winter Detective: Home for the Holidays',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_21bd6e9c467e49688e3613800e0505af/content',
        meta: '2024 · Family comedy · 1 h 35 min',
        age: '6+',
        text: 'A family reunion turns into a gentle whodunit when the old house starts giving up its secrets.',
    },
    {
        title: 'Moscow Does Not Believe in Tears',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c6754b67f9be448da7ed8d7bfba5074e/content',
        meta: '1979 · Romantic drama · 2 h 30 min',
        age: '12+',
        text: 'Three friends arrive in the big city looking for love and happiness, each in her own way.',
    },
];

function QuickPickResults() {
    const [, setPicked] = useState<string | null>(null);

    const goBack = () => {
        window.location.href = './quick_pick_filters';
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton onBackClick={goBack} showTitle title="Tonight's picks" />
            </Sticky>
            <CandidateTitleSwipeStack
                summary="Cozy · ~1.5 h · With company"
                items={PICKS}
                watchLabel="Watch"
                skipLabel="Not now"
                shuffleLabel="Shuffle"
                counterLabel="of"
                emptyTitle="That's all for tonight"
                emptyActionLabel="Shuffle again"
                onWatch={(index) => setPicked(PICKS[index]?.title ?? null)}
                spacingTop={2}
                spacingBottom={6}
            />
        </>
    );
}

export { QuickPickResults };
export default QuickPickResults;
