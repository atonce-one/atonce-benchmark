import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Accordion } from '@ds/components/Accordion';
import { Widget } from '@ds/components/Widget';
import { CandidatePartnerBankPromo } from './components/CandidatePartnerBankPromo';

const BANK_LOGO = '/api/v0/assets/by-global-id/gid_asset_5e4400cebba9415ca17f91a5083ff0ee/content';

const FAQ = [
    {
        id: 'who',
        title: 'Who can join the offer?',
        description: 'Anyone who opens their first Nova Bank debit card while the offer runs. Existing card holders are not eligible.',
    },
    {
        id: 'when',
        title: 'When will the months be credited?',
        description: 'Within 3 days of your first card payment. You will get a notification and the free period starts right away.',
    },
    {
        id: 'existing',
        title: 'What if I already have an ivi subscription?',
        description: 'The 6 free months are added on top of your current subscription and start once your paid period ends.',
    },
];

type PromoDetailProps = {
    onNavigate?: (pageId: string) => void;
};

export default function PromoDetailScreen({ onNavigate }: PromoDetailProps) {
    const [openFaq, setOpenFaq] = useState<Record<string, boolean>>({});

    const navigate = (pageId: string) => {
        if (onNavigate) onNavigate(pageId);
    };

    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Nova Bank offer"
                    onBackClick={() => navigate('profile_bank_promo')}
                />
            </Sticky>

            <CandidatePartnerBankPromo
                layout="hero"
                bankLogoSrc={BANK_LOGO}
                bankLogoAlt="Nova Bank"
                title="6 months of ivi free with a Nova Bank debit card"
                subtitle="Order the card, pay with it once and get your free months credited automatically."
                spacingTop={4}
                spacingBottom={6}
            />

            <CellGroup title="Offer terms" spacingBottom={6}>
                <Cell size="regular" style="primary" actionType="empty" title="Free period" meta="6 months" />
                <Cell size="regular" style="primary" actionType="empty" title="Minimum spend" meta="1 card payment" />
                <Cell size="regular" style="primary" actionType="empty" title="Offer valid until" meta="31 Dec 2025" />
                <Cell size="regular" style="primary" actionType="empty" title="For" meta="New card holders" />
            </CellGroup>

            <CellGroup title="How it works" spacingBottom={6}>
                <Cell
                    size="regular"
                    style="primary"
                    actionType="empty"
                    iconSize={32}
                    leftSide={<PaymentIcon name="card" size={32} />}
                    title="1. Order the card"
                    subtitle="Apply in the Nova Bank app in a few minutes"
                />
                <Cell
                    size="regular"
                    style="primary"
                    actionType="empty"
                    iconSize={32}
                    leftSide={<PaymentIcon name="payment" size={32} />}
                    title="2. Pay with it"
                    subtitle="Make any purchase with your new card"
                />
                <Cell
                    size="regular"
                    style="primary"
                    actionType="empty"
                    iconSize={32}
                    leftSide={<PaymentIcon name="gift" size={32} />}
                    title="3. Get 6 months credited"
                    subtitle="Your free ivi months appear within 3 days"
                />
            </CellGroup>

            {FAQ.map((item) => (
                <Accordion
                    key={item.id}
                    title={item.title}
                    description={item.description}
                    open={Boolean(openFaq[item.id])}
                    onOpenChange={(open) => setOpenFaq((prev) => ({ ...prev, [item.id]: open }))}
                />
            ))}

            <Widget
                title="Ready to start?"
                subtitle="Get a Nova Bank debit card and watch ivi free for 6 months."
                buttonLabel="Get the card"
                buttonVariant="Primary"
                onAction={() => navigate('bank_handoff')}
            />
        </>
    );
}

export { PromoDetailScreen };
