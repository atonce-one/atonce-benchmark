import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CandidatePromoCodeHandoff } from './components/CandidatePromoCodeHandoff';

type BankHandoffScreenProps = {
    onClose?: () => void;
    onOpenApp?: () => void;
    onOpenWebsite?: () => void;
    onCopy?: (code: string) => void;
};

function BankHandoffScreen({ onClose, onOpenApp, onOpenWebsite, onCopy }: BankHandoffScreenProps) {
    return (
        <>
            <Sticky side="top" disableBodyPadding stackChildren={false}>
                <Navbar
                    showStatusBar
                    showBackButton={false}
                    showTitle
                    title="Get the card"
                    showCloseButton
                    closeButtonPosition="right"
                    onCloseClick={onClose}
                />
            </Sticky>

            <CandidatePromoCodeHandoff
                bankLogoSrc="/api/v0/assets/by-global-id/gid_asset_be19d96d20324cd188a100b724a24944/content"
                bankLogoAlt="Nova Bank"
                instruction="Order your card in the Nova Bank app and enter this code"
                code="IVI6FREE"
                copyLabel="Copy"
                copiedLabel="Copied"
                primaryLabel="Open Nova Bank app"
                secondaryLabel="Go to website"
                note="The 6 free months are credited after your first card payment"
                onCopy={onCopy}
                onPrimaryClick={onOpenApp}
                onSecondaryClick={onOpenWebsite}
                spacingTop={6}
                spacingBottom={8}
            />
        </>
    );
}

export default BankHandoffScreen;
export { BankHandoffScreen };
