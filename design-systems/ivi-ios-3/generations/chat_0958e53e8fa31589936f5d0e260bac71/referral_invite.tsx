import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Input } from '@ds/components/Input';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Cell } from '@ds/components/Cell';
import { Tile } from '@ds/components/Tile';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Invite friends
 * Referral flow, screen 3 of 6: personal link and code with one-tap copy,
 * share options and one primary Share link button. Empty space below is intentional.
 */
function ReferralInviteScreen() {
    const [copied, setCopied] = useState<'link' | 'code' | null>(null);

    const copy = (value: string, what: 'link' | 'code') => {
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            void navigator.clipboard.writeText(value);
        }
        setCopied(what);
    };

    const tileClass = '!w-full !min-w-0';

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    size="small"
                    showBackButton
                    onBackClick={() => {
                        window.location.href = './referral_landing';
                    }}
                    showTitle
                    title="Invite friends"
                />
            </Sticky>

            <Section spacingTop={4} spacingBottom={4} gap="Medium">
                <Input
                    floatingLabel
                    placeholder="Your link"
                    value="ivi.ru/r/ANNA14"
                    readOnly
                    ariaLabel="Your referral link"
                    hasRightSide
                    rightSideType="icon"
                    rightSide={<DefaultIcon name="copy" size={20} />}
                    rightAriaLabel="Copy link"
                    onRightClick={() => copy('https://ivi.ru/r/ANNA14', 'link')}
                    hasCaption={copied === 'link'}
                    caption="Link copied"
                />
                <Cell
                    size="medium"
                    style="primary"
                    title="ANNA14"
                    subtitle="Your code"
                    subtitlePosition="above"
                    actionType="buttonRight"
                    buttonText={copied === 'code' ? 'Copied' : 'Copy'}
                    buttonStyle="secondaryOverlay"
                    onAction={() => copy('ANNA14', 'code')}
                />
            </Section>

            <Section spacingBottom={6}>
                <div className="grid grid-cols-4 gap-2">
                    <Tile
                        type="compact"
                        contentType="icon"
                        title="Messages"
                        iconSrc="/api/v0/assets/by-global-id/gid_asset_8fa96ee72c864c04b6bb810c50d4cac2/content"
                        ariaLabel="Share via Messages"
                        className={tileClass}
                    />
                    <Tile
                        type="compact"
                        contentType="icon"
                        title="Telegram"
                        iconSrc="/api/v0/assets/by-global-id/gid_asset_9a779d0504324390ac7f8b530fa6785f/content"
                        ariaLabel="Share via Telegram"
                        className={tileClass}
                    />
                    <Tile
                        type="compact"
                        contentType="icon"
                        title="WhatsApp"
                        iconSrc="/api/v0/assets/by-global-id/gid_asset_946aaa3b8b304055ac252c05a4150b38/content"
                        ariaLabel="Share via WhatsApp"
                        className={tileClass}
                    />
                    <Tile
                        type="compact"
                        contentType="avatar"
                        title="Contacts"
                        avatarLetter="C"
                        ariaLabel="Share with contacts"
                        className={tileClass}
                    />
                </div>
            </Section>

            <Section spacingBottom={4} gap="Medium">
                <Button
                    label="Share link"
                    style="primary"
                    size={56}
                    fullWidth
                    href="./referral_share_sheet"
                />
                <p className="text-caption text-text-base-secondary text-center">
                    You get +14 days for every friend who subscribes
                </p>
            </Section>
        </>
    );
}

export { ReferralInviteScreen };
export default ReferralInviteScreen;
