import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Widget } from '@ds/components/Widget';
import { Input } from '@ds/components/Input';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { DefaultIcon } from '@ds/components/DefaultIcon';

/**
 * ## Page: Gift sent
 * Step 5 of the gift purchase: purchase confirmed, gift card preview,
 * share link with Copy, and a primary Send now action (host-handled via onAction).
 */
function GiftCardPreview() {
  return (
    <section className="relative h-60 w-full overflow-hidden rounded-lg bg-surface-base-plate font-sans">
      <img
        src="/api/v0/assets/by-global-id/gid_asset_9658fbff2f684225b63e6d8d2b9d1873/content"
        alt="Gift card artwork"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-surface-base-page to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 rounded-t-lg bg-surface-base-plate p-4">
        <span className="text-body-l font-bold text-text-base-primary">3 months of ivi</span>
        <span className="text-callout font-medium text-text-base-primary">To Anna</span>
        <span className="text-callout font-medium text-text-base-secondary">From Alex</span>
        <span className="text-caption font-regular text-text-base-secondary">Happy holidays! Enjoy the movies</span>
      </div>
    </section>
  );
}

function GiftSuccessScreen() {
  const [copied, setCopied] = useState(false);
  const link = 'ivi.ru/gift/A7K2-91QX';

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(link).catch(() => undefined);
    }
    setCopied(true);
  };

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showNavigation
          showBackButton={false}
          showExtraButton
          extraButtonIcon="close"
          onExtraClick={() => window.history.back()}
        />
      </Sticky>

      <GiftCardPreview />

      <Section spacingTop={6}>
        <BlockHeader
          size="section"
          composition="chep"
          header="Your gift is ready"
          subheader="Share the link or send the gift to Anna right now"
        />
      </Section>

      <Widget
        title="Your gift is ready"
        subtitle="Share the link or send the gift to Anna right now"
        buttonLabel="Send now"
        buttonVariant="Primary"
        onAction={() => undefined}
      >
        <Input
          readOnly
          defaultValue={link}
          placeholder="Gift link"
          rightSideType="button"
          hasRightSide
          rightSide={<DefaultIcon name="copy" size={16} color="currentColor" />}
          rightAriaLabel="Copy"
          onRightClick={handleCopy}
          hasCaption
          caption={copied ? 'Link copied' : 'Gift link'}
          ariaLabel="Gift link"
        />
      </Widget>
    </>
  );
}

export default GiftSuccessScreen;
export { GiftSuccessScreen };
