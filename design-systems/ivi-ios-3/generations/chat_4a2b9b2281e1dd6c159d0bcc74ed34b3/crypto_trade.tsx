import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CandidateTradeOrderForm } from './components/CandidateTradeOrderForm';

function CryptoTradeScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    backButtonText="Назад"
                    onBackClick={() => {}}
                    showTitle
                    title="Bitcoin"
                />
            </Sticky>

            <CandidateTradeOrderForm
                ticker="BTC"
                coinName="Bitcoin"
                logoColor="#f7931a"
                rate={6120000}
                fiatBalance={150000}
                coinBalance={0.0125}
                feePercent={0.1}
                defaultSide="buy"
                onSubmit={() => {}}
                spacingTop={4}
                spacingBottom={8}
            />
        </>
    );
}

export { CryptoTradeScreen };
