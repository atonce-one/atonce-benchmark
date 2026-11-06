import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateAssetPriceChart } from './components/CandidateAssetPriceChart';

/**
 * ## Page: Crypto exchange — Bitcoin
 *
 * One coin: the price, the change for the chosen period, the chart, Buy and Sell,
 * and three other coins to switch to.
 */
export default function CryptoExchangeScreen() {
    const [period, setPeriod] = useState<'1D' | '1W' | '1M' | '1Y'>('1D');

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Биткоин" surface="opaque" />
            </Sticky>

            <CandidateAssetPriceChart
                name="Биткоин"
                symbol="BTC"
                logoSrc="/api/v0/assets/by-global-id/gid_asset_52a375f8b11c4b219bcc8146482054a5/content"
                price={'6\u00A0441\u00A0280\u00A0₽'}
                value={period}
                onPeriodChange={setPeriod}
                periods={[
                    { key: '1D', label: '1Д', change: 1.84, points: [61.2, 61.8, 61.5, 62.4, 62.1, 63.0, 62.7, 63.6, 63.4, 64.1, 63.9, 64.4] },
                    { key: '1W', label: '1Н', change: -3.27, points: [66.8, 67.4, 66.1, 65.2, 65.9, 64.3, 63.8, 64.6, 63.1, 63.7, 64.0, 64.4] },
                    { key: '1M', label: '1М', change: 8.45, points: [59.4, 58.7, 60.2, 61.0, 60.4, 62.3, 61.7, 63.5, 62.8, 64.9, 63.6, 64.4] },
                    { key: '1Y', label: '1Г', change: 112.6, points: [30.3, 32.1, 29.8, 35.4, 38.9, 36.2, 42.7, 47.5, 45.1, 53.8, 58.2, 64.4] },
                ]}
                spacingTop={2}
                spacingBottom={4}
            />

            <Section spacingTop={2} spacingBottom={6}>
                <div className="grid grid-cols-2 gap-3">
                    <Button style="primary" size={48} fullWidth label="Купить" />
                    <Button style="secondaryOverlay" size={48} fullWidth label="Продать" />
                </div>
            </Section>

            <CellGroup title="Другие монеты" spacingBottom={6}>
                <Cell
                    title="Ethereum"
                    subtitle="+2,1% за день"
                    meta={'312\u00A0940\u00A0₽'}
                    leftSideType="avatar"
                    leftSide={
                        <Avatar
                            size="athena"
                            imageSrc="/api/v0/assets/by-global-id/gid_asset_04d020e7aa9b4544b919fa2cd6d919ee/content"
                            alt="Ethereum"
                        />
                    }
                    actionType="shevron"
                />
                <Cell
                    title="Toncoin"
                    subtitle="−0,8% за день"
                    meta={'512\u00A0₽'}
                    leftSideType="avatar"
                    leftSide={<Avatar size="athena" letter="T" letterColor="#0098ea" alt="Toncoin" />}
                    actionType="shevron"
                />
                <Cell
                    title="Solana"
                    subtitle="+4,6% за день"
                    meta={'14\u00A0870\u00A0₽'}
                    leftSideType="avatar"
                    leftSide={
                        <Avatar
                            size="athena"
                            imageSrc="/api/v0/assets/by-global-id/gid_asset_a52b5c4084ae45fbbcf517297edb04f8/content"
                            alt="Solana"
                        />
                    }
                    actionType="shevron"
                />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export { CryptoExchangeScreen };
