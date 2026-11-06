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
 * Referral flow, screen 3 of 6: personal link and code with one-tap copy, share options and one Share link button.
 */
function ReferralInviteScreen() {
  const [copied, setCopied] = useState<'none' | 'link' | 'code'>('none');

  const copy = (value: string, kind: 'link' | 'code') => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => undefined);
    }
    setCopied(kind);
  };

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          showTitle
          title="Invite friends"
          onBackClick={() => { window.location.href = './referral_landing'; }}
        />
      </Sticky>

      <Section spacingTop={4} spacingBottom={4} gap="Medium">
        <Input
          readOnly
          floatingLabel
          placeholder="Your link"
          value="ivi.ru/r/ANNA14"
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
          subtitle={copied === 'code' ? 'Code copied' : 'Your code'}
          subtitlePosition="above"
          actionType="buttonRight"
          buttonText="Copy"
          buttonStyle="secondaryOverlay"
          onAction={() => copy('ANNA14', 'code')}
        />
      </Section>

      <Section spacingBottom={6}>
        <div className="flex gap-4">
          <Tile type="compact" contentType="avatar" avatarLetter="M" title="Messages" ariaLabel="Share via Messages" />
          <Tile type="compact" contentType="avatar" avatarLetter="T" title="Telegram" ariaLabel="Share via Telegram" />
          <Tile type="compact" contentType="avatar" avatarLetter="W" title="WhatsApp" ariaLabel="Share via WhatsApp" />
          <Tile type="compact" contentType="avatar" avatarLetter="C" title="Contacts" ariaLabel="Share with contacts" />
        </div>
      </Section>

      <Section spacingBottom={6} gap="Small">
        <Button
          style="primary"
          size={56}
          fullWidth
          label="Share link"
          href="./referral_share_sheet"
        />
        <p className="text-caption text-text-base-secondary">You get +14 days for every friend who subscribes</p>
      </Section>
    </>
  );
}

export { ReferralInviteScreen };
