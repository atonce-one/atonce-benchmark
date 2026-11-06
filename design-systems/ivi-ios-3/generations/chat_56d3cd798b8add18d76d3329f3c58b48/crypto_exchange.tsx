import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { CandidateAssetPriceChart } from './components/CandidateAssetPriceChart';

/**
 * ## Page: Crypto exchange
 *
 * Главный экран криптобиржи: цена Bitcoin с графиком и выбором периода,
 * кнопки «Купить» и «Продать», короткий список активов портфеля.
 */
function CryptoExchangeScreen() {
    const handleBuy = () => {
        // заглушка: открыть покупку
    };
    const handleSell = () => {
        // заглушка: открыть продажу
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showTitle title="Биржа" />
            </Sticky>

            <CandidateAssetPriceChart
                name="Bitcoin"
                ticker="BTC"
                price={6523000}
                currency="₽"
                defaultPeriodIndex={0}
                periods={[
                    { label: '1Д', points: [6420000, 6398000, 6431000, 6455000, 6440000, 6472000, 6468000, 6501000, 6489000, 6523000], changePercent: 1.6 },
                    { label: '1Н', points: [6610000, 6580000, 6545000, 6590000, 6512000, 6470000, 6498000, 6455000, 6501000, 6523000], changePercent: -1.32 },
                    { label: '1М', points: [5980000, 6050000, 6010000, 6150000, 6230000, 6190000, 6320000, 6410000, 6380000, 6523000], changePercent: 9.08 },
                    { label: '1Г', points: [3120000, 3410000, 3890000, 3650000, 4520000, 5100000, 4870000, 5630000, 6050000, 6523000], changePercent: 109.07 },
                ]}
                spacingTop={4}
                spacingBottom={4}
            />

            <Section spacingTop={2} spacingBottom={6} gap="Small">
                <Button style="primary" size={48} fullWidth label="Купить" onClick={handleBuy} />
                <Button style="secondaryOverlay" size={48} fullWidth label="Продать" onClick={handleSell} />
            </Section>

            <CellGroup title="Мой портфель" spacingTop={2} spacingBottom={8}>
                <Cell
                    title="Bitcoin"
                    subtitle="0,042 BTC"
                    leftSideType="avatar"
                    leftSide={<Avatar size="athena" letter="B" letterColor="#f7931a" />}
                    meta="273 966 ₽"
                    actionType="empty"
                />
                <Cell
                    title="Ethereum"
                    subtitle="1,25 ETH"
                    leftSideType="avatar"
                    leftSide={<Avatar size="athena" letter="E" letterColor="#627eea" />}
                    meta="310 388 ₽"
                    actionType="empty"
                />
                <Cell
                    title="Toncoin"
                    subtitle="180 TON"
                    leftSideType="avatar"
                    leftSide={<Avatar size="athena" letter="T" letterColor="#0098ea" />}
                    meta="92 232 ₽"
                    actionType="empty"
                />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { CryptoExchangeScreen };
