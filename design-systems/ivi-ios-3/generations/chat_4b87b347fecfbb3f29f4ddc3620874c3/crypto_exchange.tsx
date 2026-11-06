import React, { useState } from 'react';
import { Avatar } from '@ds/components/Avatar';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateCryptoPriceChart } from './components/CandidateCryptoPriceChart';

/**
 * ## Page: Crypto exchange
 *
 * One coin in focus: price, period change, chart, buy and sell. Below, three other coins.
 */
function CryptoExchangeScreen() {
    const [tradeSide, setTradeSide] = useState<'buy' | 'sell' | null>(null);
    const [periodIndex, setPeriodIndex] = useState(0);

    const handleTrade = (side: 'buy' | 'sell') => {
        setTradeSide(side);
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Bitcoin" surface="opaque" />
            </Sticky>

            <CandidateCryptoPriceChart
                logoSrc="/api/v0/assets/by-global-id/gid_asset_52a375f8b11c4b219bcc8146482054a5/content"
                name="Bitcoin"
                ticker="BTC"
                price={6260450}
                defaultPeriodIndex={periodIndex}
                onPeriodChange={setPeriodIndex}
                onTrade={handleTrade}
                buyLabel={tradeSide === 'buy' ? 'Купить ✓' : 'Купить'}
                sellLabel={tradeSide === 'sell' ? 'Продать ✓' : 'Продать'}
                periods={[
                    { label: '1Д', change: 2.4, points: [6113000, 6098000, 6125000, 6110000, 6162000, 6189000, 6171000, 6228000, 6241000, 6260450] },
                    { label: '1Н', change: -3.1, points: [6461000, 6420000, 6448000, 6375000, 6392000, 6318000, 6334000, 6281000, 6247000, 6260450] },
                    { label: '1М', change: 8.7, points: [5759000, 5812000, 5730000, 5941000, 6018000, 5927000, 6129000, 6088000, 6214000, 6260450] },
                    { label: '1Г', change: 41.2, points: [4433000, 4610000, 4382000, 4890000, 5241000, 5020000, 5563000, 5810000, 6041000, 6260450] },
                ]}
                spacingTop={4}
                spacingBottom={6}
            />

            <CellGroup title="Другие монеты" spacingBottom={8}>
                <Cell
                    title="Ethereum"
                    subtitle="ETH"
                    meta="243 180 ₽"
                    leftSideType="avatar"
                    leftSide={<Avatar size="cloven" imageSrc="/api/v0/assets/by-global-id/gid_asset_04d020e7aa9b4544b919fa2cd6d919ee/content" alt="Ethereum" />}
                    actionType="shevron"
                    hasDivider
                />
                <Cell
                    title="Toncoin"
                    subtitle="TON"
                    meta="512 ₽"
                    leftSideType="avatar"
                    leftSide={<Avatar size="cloven" letter="T" letterColor="#0098ea" alt="Toncoin" />}
                    actionType="shevron"
                    hasDivider
                />
                <Cell
                    title="Solana"
                    subtitle="SOL"
                    meta="13 940 ₽"
                    leftSideType="avatar"
                    leftSide={<Avatar size="cloven" imageSrc="/api/v0/assets/by-global-id/gid_asset_a52b5c4084ae45fbbcf517297edb04f8/content" alt="Solana" />}
                    actionType="shevron"
                />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}

export { CryptoExchangeScreen };
