import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Input } from '@ds/components/Input';
import { Cell } from '@ds/components/Cell';
import { Tile } from '@ds/components/Tile';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Invite friends
 * Referral flow step 3: the personal link and code with copy actions,
 * a short row of share options and one Share link button.
 */
function ReferralInviteScreen() {
    const [copied, setCopied] = useState<'none' | 'link' | 'code'>('none');

    const copy = (text: string, what: 'link' | 'code') => {
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(text).catch(() => undefined);
        }
        setCopied(what);
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    onBackClick={() => window.history.back()}
                    showTitle
                    title="Invite friends"
                />
            </Sticky>

            <Section spacingTop={4} spacingBottom={6} gap="Tight">
                <h1 className="font-sans font-bold text-title-s text-text-base-primary">
                    Friend gets a trial bonus, you get +14 days
                </h1>
                <p className="font-sans text-body text-text-base-secondary">
                    Share your link or code — the bonus applies after their first subscription.
                </p>
            </Section>

            <Section spacingBottom={6} gap="Small">
                <Input
                    readOnly
                    floatingLabel
                    placeholder="Your link"
                    value="ivi.ru/invite/ANNA14"
                    ariaLabel="Your referral link"
                    hasRightSide
                    rightSideType="icon"
                    rightSide={<DefaultIcon name="copy" size={20} />}
                    rightAriaLabel="Copy link"
                    onRightClick={() => copy('https://ivi.ru/invite/ANNA14', 'link')}
                    hasCaption={copied === 'link'}
                    caption="Link copied"
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="ANNA14"
                    subtitle={copied === 'code' ? 'Code copied' : 'Your code'}
                    subtitlePosition="above"
                    actionType="buttonRight"
                    buttonText="Copy"
                    buttonStyle="secondaryOverlay"
                    onAction={() => copy('ANNA14', 'code')}
                />
            </Section>

            <Section spacingBottom={6}>
                <div className="flex gap-2 overflow-x-auto">
                    <Tile type="regular" contentType="avatar" avatarLetter="T" title="Telegram" ariaLabel="Share via Telegram" />
                    <Tile type="regular" contentType="avatar" avatarLetter="W" title="WhatsApp" ariaLabel="Share via WhatsApp" />
                    <Tile type="regular" contentType="avatar" avatarLetter="M" title="Messages" ariaLabel="Share via Messages" />
                    <Tile type="regular" contentType="avatar" avatarLetter="C" title="Contacts" ariaLabel="Share with contacts" />
                    <Tile type="regular" contentType="avatar" avatarLetter="…" title="More" ariaLabel="More share options" />
                </div>
            </Section>

            <Section spacingBottom={4} gap="Small">
                <Button
                    style="primary"
                    size={56}
                    fullWidth
                    label="Share link"
                    href="./referral_share_sheet"
                />
                <p className="font-sans text-footnote text-text-base-secondary">
                    +14 days are added once your friend pays for their first month. Up to 10 rewards per year.
                </p>
            </Section>
        </>
    );
}

export { ReferralInviteScreen };
