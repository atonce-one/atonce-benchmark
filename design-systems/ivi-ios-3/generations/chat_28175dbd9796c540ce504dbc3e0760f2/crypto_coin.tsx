import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Widget } from '@ds/components/Widget';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidatePriceChart } from './components/CandidatePriceChart';

const BTC_PERIODS: { label: string; points: number[]; change: string; trend: 'up' | 'down' }[] = [
    {
        label: '1Д',
        change: '+1,42% · +85 700 ₽',
        trend: 'up',
        points: [6034300, 6041800, 6029500, 6052200, 6068900, 6061400, 6083700, 6079200, 6097600, 6091300, 6108800, 6114500, 6110200, 6120000],
    },
    {
        label: '1Н',
        change: '−2,15% · −134 500 ₽',
        trend: 'down',
        points: [6254500, 6231800, 6270100, 6208400, 6172600, 6190300, 6141900, 6103200, 6135700, 6092400, 6078100, 6109900, 6120000],
    },
    {
        label: '1М',
        change: '+7,86% · +446 000 ₽',
        trend: 'up',
        points: [5674000, 5721300, 5658900, 5779400, 5854100, 5812600, 5921800, 5893500, 5998700, 5961200, 6066300, 6049800, 6120000],
    },
    {
        label: '1Г',
        change: '+61,3% · +2 325 800 ₽',
        trend: 'up',
        points: [3794200, 3961500, 3722800, 4318600, 4987300, 4756100, 5164900, 5598200, 5372400, 5821700, 5663900, 5978400, 6120000],
    },
    {
        label: 'Всё',
        change: '+398% · +4 891 300 ₽',
        trend: 'up',
        points: [1228700, 1812400, 3256900, 2104500, 1639800, 2531200, 4752600, 3548300, 5163900, 6120000],
    },
];

const formatRub = (value: number) => `${Math.round(value).toLocaleString('ru-RU')} ₽`;

const goTo = (pageId: string) => {
    if (typeof window !== 'undefined') window.location.assign(`./${pageId}`);
};

function CryptoCoinScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Bitcoin"
                    onBackClick={() => goTo('crypto_market')}
                />
            </Sticky>

            <CandidatePriceChart
                ticker="BTC"
                currentPrice="6 120 000 ₽"
                periods={BTC_PERIODS}
                defaultActivePeriodIndex={0}
                formatPrice={formatRub}
                spacingTop={4}
                spacingBottom={6}
            />

            <CellGroup title="О монете" spacingTop={0} spacingBottom={6}>
                <Cell title="Капитализация" meta="120,4 трлн ₽" actionType="empty" hasDivider />
                <Cell title="Объём за 24 ч" meta="2,87 трлн ₽" actionType="empty" hasDivider />
                <Cell title="Максимум за 24 ч" meta="6 148 900 ₽" actionType="empty" />
            </CellGroup>

            <Widget
                title="0,0421 BTC"
                subtitle="≈ 257 600 ₽"
                buttonLabel="Купить"
                config={{ title: '0,0421 BTC', subtitle: '≈ 257 600 ₽' }}
                onAction={() => goTo('crypto_trade')}
            />

            <Sticky side="bottom">
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export default CryptoCoinScreen;
export { CryptoCoinScreen };
