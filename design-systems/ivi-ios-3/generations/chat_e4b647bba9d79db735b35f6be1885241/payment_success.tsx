import { useEffect, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { ButtonLoader } from '@ds/components/ButtonLoader';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';

type PaymentStatus = 'processing' | 'success';

/**
 * ## Page: Payment processing and success
 *
 * Step 4 of 5 of the rental flow. While the payment runs, a spinner with aria-busy="true";
 * then the success state with one primary Watch now button. The exported default shows success.
 */
function PaymentSuccessScreen({ initialStatus = 'success' }: { initialStatus?: PaymentStatus }) {
    const [status, setStatus] = useState<PaymentStatus>(initialStatus);

    useEffect(() => {
        if (status !== 'processing') return;
        const timer = window.setTimeout(() => setStatus('success'), 2500);
        return () => window.clearTimeout(timer);
    }, [status]);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showNavigation
                    showBackButton={false}
                    showCloseButton
                    closeButtonPosition="right"
                    showExtraButton
                    extraButtonIcon="close"
                    onExtraClick={() => window.history.back()}
                    onCloseClick={() => window.history.back()}
                />
            </Sticky>

            {status === 'processing' ? (
                <Section spacingTop={12} spacingBottom={12} gap="Medium">
                    <div aria-busy="true" role="status" className="flex flex-col items-center gap-6 text-center">
                        <ButtonLoader size={20} />
                        <div className="flex flex-col items-center gap-2 text-center">
                            <BlockHeader header="Processing payment…" size="page" className="justify-center text-center" />
                            <p className="text-[15px] leading-5 text-white/60">This usually takes a few seconds</p>
                        </div>
                    </div>
                </Section>
            ) : (
                <Section spacingTop={12} spacingBottom={12} gap="Medium">
                    <div role="status" className="flex flex-col items-center gap-6 text-center">
                        <SymbolIcon name="success_round" size={72} />
                        <div className="flex flex-col items-center gap-2 text-center">
                            <BlockHeader header="Done! Enjoy the movie" size="page" className="justify-center text-center" />
                            <p className="text-[15px] leading-5 text-white/60">
                                Dune: Part Two is rented in 4K. You'll have 48 hours to watch after you start.
                            </p>
                        </div>
                    </div>
                </Section>
            )}

            {status === 'success' && (
                <Sticky side="bottom">
                    <Section spacingTop={4} spacingBottom={8} gap="Small">
                        <Button label="Watch now" style="primary" size={56} fullWidth />
                        <Button label="Go to Purchases" style="secondaryOverlay" size={56} fullWidth />
                    </Section>
                </Sticky>
            )}
        </>
    );
}

export { PaymentSuccessScreen };
