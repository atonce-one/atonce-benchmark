import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Widget } from '@ds/components/Widget';
import { Input } from '@ds/components/Input';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Section } from '@ds/components/Section';
import { CandidateGiftCard } from './components/CandidateGiftCard';

function GiftRedeemScreen() {
    const [code, setCode] = useState('A7K2-91QX');
    const isEmpty = code.trim().length === 0;

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Redeem your gift" />
            </Sticky>

            <CandidateGiftCard
                imageSrc="/api/v0/assets/by-global-id/gid_asset_9658fbff2f684225b63e6d8d2b9d1873/content"
                imageAlt="Gift card artwork"
                duration="3 months of ivi"
                recipientName=""
                senderName="Alex"
                message="Happy holidays! Enjoy the movies"
                aspect="wide"
            />

            <Section spacingTop={0} spacingBottom={0} sidePadding="Default" gap="None">
                <BlockHeader
                    size="section"
                    composition="chep"
                    header="Redeem your gift"
                    subheader="Enter your gift code to activate your subscription"
                />
            </Section>

            <Widget
                title="Redeem your gift"
                subtitle="Enter your gift code to activate your subscription"
                buttonLabel="Activate"
                buttonVariant="Primary"
                buttonDisabled={isEmpty}
                config={{
                    title: 'Redeem your gift',
                    subtitle: 'Enter your gift code to activate your subscription',
                }}
                onAction={() => {}}
            >
                <Input
                    rounding="base"
                    floatingLabel
                    placeholder="Gift code"
                    value={code}
                    onChange={setCode}
                    ariaLabel="Gift code"
                />
            </Widget>
        </>
    );
}

export default GiftRedeemScreen;
export { GiftRedeemScreen };
