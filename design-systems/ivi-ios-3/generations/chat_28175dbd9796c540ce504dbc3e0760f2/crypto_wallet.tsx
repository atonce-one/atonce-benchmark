import { Navbar } from '@ds/components/Navbar';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateCryptoBalanceHero } from './components/CandidateCryptoBalanceHero';

const navigate = (path: string) => {
    if (typeof window !== 'undefined') {
        window.location.href = path;
    }
};

const assets = [
    { ticker: 'BTC', name: 'Bitcoin', amount: '0,0421 BTC', value: '52 380 ₽', color: '#F7931A' },
    { ticker: 'ETH', name: 'Ethereum', amount: '0,615 ETH', value: '31 240 ₽', color: '#627EEA' },
    { ticker: 'USDT', name: 'Tether', amount: '160,5 USDT', value: '14 790 ₽', color: '#26A17B' },
];

const operations = [
    { title: 'Покупка BTC', date: '12 июня, 14:32', amount: '+0,0062 BTC' },
    { title: 'Продажа ETH', date: '10 июня, 09:15', amount: '−0,12 ETH' },
    { title: 'Пополнение', date: '8 июня, 18:47', amount: '+10 000 ₽' },
];

function CryptoWallet() {
    const handleTopUp = () => navigate('./crypto_trade?tab=buy');
    const handleWithdraw = () => {
        // Демо: вывод средств пока не подключён
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Кошелёк"
                    onBackClick={() => navigate('./crypto_market')}
                />
            </Sticky>

            <CandidateCryptoBalanceHero
                label="Всего на счёте"
                amount="98 410 ₽"
                change="−1 120 ₽ · −1,1% за 24 ч"
                trend="down"
                actions={[
                    { label: 'Пополнить', style: 'primary', onClick: handleTopUp },
                    { label: 'Вывести', style: 'secondaryOverlay', onClick: handleWithdraw },
                ]}
            />

            <CellGroup title="Активы" spacingBottom={6}>
                {assets.map((asset, index) => (
                    <Cell
                        key={asset.ticker}
                        title={asset.name}
                        subtitle={asset.amount}
                        meta={asset.value}
                        leftSide={<Avatar letter={asset.ticker.charAt(0)} letterColor={asset.color} alt={asset.name} />}
                        leftSideType="avatar"
                        actionType="shevron"
                        onAction={() => navigate(`./crypto_coin?ticker=${asset.ticker}`)}
                        hasDivider={index < assets.length - 1}
                    />
                ))}
            </CellGroup>

            <CellGroup title="История" spacingBottom={6}>
                {operations.map((operation, index) => (
                    <Cell
                        key={operation.title}
                        title={operation.title}
                        subtitle={operation.date}
                        meta={operation.amount}
                        actionType="empty"
                        hasDivider={index < operations.length - 1}
                    />
                ))}
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={3} showGradient />
            </Sticky>
        </>
    );
}

export default CryptoWallet;
export { CryptoWallet };
