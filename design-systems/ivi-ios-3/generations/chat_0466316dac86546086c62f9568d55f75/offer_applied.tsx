import { useMemo } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { CandidateFlowResultState } from './components/CandidateFlowResultState';

type RetentionVariant = 'discount' | 'plan' | 'pause';

type OfferAppliedProps = {
    variant?: RetentionVariant;
    pauseMonths?: number;
    onContinueWatching?: () => void;
    onBackToSubscription?: () => void;
    onClose?: () => void;
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const readQuery = (): { variant?: RetentionVariant; months?: number } => {
    if (typeof window === 'undefined') return {};
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('variant');
    const variant = raw === 'discount' || raw === 'plan' || raw === 'pause' ? raw : undefined;
    const monthsRaw = Number(params.get('months'));
    const months = monthsRaw >= 1 && monthsRaw <= 3 ? monthsRaw : undefined;
    return { variant, months };
};

// Pause resumes on the 30th, counting from the current billing date (30 October in the preview).
const resumeDate = (months: number) => {
    const index = (9 + months) % 12;
    const day = MONTHS[index] === 'February' ? 28 : 30;
    return `${day} ${MONTHS[index]}`;
};

const getContent = (variant: RetentionVariant, months: number) => {
    switch (variant) {
        case 'pause':
            return {
                title: 'Subscription paused',
                message: `Paused until ${resumeDate(months)}. We'll keep your history, recommendations and downloads.`,
                icon: <SymbolIcon name="pause" size={72} color="currentColor" />,
                tone: 'neutral' as const,
            };
        case 'plan':
            return {
                title: 'Plan changed',
                message: 'You are now on the Basic plan. Your next payment is 299 ₽ on 30 November.',
                icon: <SymbolIcon name="success_round" size={72} color="currentColor" />,
                tone: 'success' as const,
            };
        default:
            return {
                title: 'Offer applied',
                message: '50% off for the next 3 months. Your next payment is 199 ₽ on 30 November.',
                icon: <SymbolIcon name="success_round" size={72} color="currentColor" />,
                tone: 'success' as const,
            };
    }
};

function OfferAppliedScreen({
    variant,
    pauseMonths,
    onContinueWatching,
    onBackToSubscription,
    onClose,
}: OfferAppliedProps) {
    const query = useMemo(readQuery, []);
    const activeVariant: RetentionVariant = variant ?? query.variant ?? 'discount';
    const months = pauseMonths ?? query.months ?? 3;
    const content = getContent(activeVariant, months);

    return (
        <>
            <Sticky side="top" disableBodyPadding stackChildren={false}>
                <Navbar surface="transparent"
                    showStatusBar
                    showBackButton={false}
                    showExtraButton
                    extraButtonIcon="close"
                    onExtraClick={onClose ?? onContinueWatching}
                />
            </Sticky>

            <CandidateFlowResultState
                spacingTop={8}
                tone={content.tone}
                icon={content.icon}
                title={content.title}
                message={content.message}
                primaryButtonText="Continue watching"
                onPrimaryClick={onContinueWatching}
                secondaryButtonText="Back to subscription"
                onSecondaryClick={onBackToSubscription}
            />
        </>
    );
}

export default OfferAppliedScreen;
export { OfferAppliedScreen };
