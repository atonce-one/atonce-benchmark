import React from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { TextBadge } from '@ds/components/TextBadge';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { PosterShelf } from '@ds/components/PosterShelf';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { ListIcon } from '@ds/components/ListIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';

export default function DunningRecovered() {
  const posters: React.ComponentProps<typeof PosterShelf>['posters'] = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_c9b1c0f6167e42fea51c37e119ea2d94/content', alt: 'Fallout', ageValue: '18+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_e38ad211502f49a8b664fd3e95bcc92a/content', alt: 'The Last of Us', ageValue: '18+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_7a3a5c6a72c64a46a946831b1165b1d7/content', alt: 'The Penguin', ageValue: '18+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_262b72fd435c44c19e373b9702bbf046/content', alt: 'Parasite', ageValue: '18+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_73193e03d52a463b8d0d1e3aa5d26bd7/content', alt: 'The Substance', ageValue: '18+' }
  ];

  return <>
    <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
      <Navbar showStatusBar surface="transparent" showBackButton={false} showCloseButton closeButtonPosition="right" onCloseClick={() => window.history.back()}/>
    </Sticky>
    <Section background="Primary" sidePadding="None" spacingTop={0} spacingBottom={12} gap="None">
      <Section spacingTop={12} spacingBottom={0} gap="Small">
        <div className="flex flex-col items-center gap-4 pt-12 text-center">
          <div className="flex items-center justify-center w-20 h-20 rounded-full bg-surface-success-transparent24">
            <SymbolIcon name="success_solid" size={56} color="currentColor" className="text-surface-success-primary"/>
          </div>
          <div className="flex flex-col items-center gap-2">
            <h1 className="text-title-s font-bold text-text-base-primary">Subscription restored</h1>
            <TextBadge variant="beirut" size="medium" label="Active"/>
          </div>
          <p className="text-body text-text-base-secondary">
            Payment went through. Everything in your ivi subscription is available again.
          </p>
        </div>
      </Section>

      <Section sidePadding="None" spacingTop={8} spacingBottom={0} gap="None">
        <CellGroup density="subscription" spacingTop={0} spacingBottom={0}>
          <Cell title="ivi subscription" subtitle="Plan" iconSize={20} leftSide={<AdvantageIcon name="movies" size={20}/>} hasDivider/>
          <Cell title="399 ₽" subtitle="Amount paid" iconSize={20} leftSide={<ListIcon name="invoice" size={20}/>} hasDivider/>
          <Cell title="Tinkoff ··· 1122" subtitle="Card" iconSize={20} leftSide={<PaymentIcon name="card" size={20}/>} hasDivider/>
          <Cell title="12 January" subtitle="Next renewal · 399 ₽ / month" iconSize={20} leftSide={<DefaultIcon name="clock" size={20}/>}/>
        </CellGroup>
      </Section>

      <Section spacingTop={6} spacingBottom={0} gap="Tight">
        <Button style="primary" size={48} fullWidth label="Continue watching"/>
        <Button style="secondaryOverlay" size={48} fullWidth label="Manage subscription"/>
      </Section>

      <Section sidePadding="None" spacingTop={12} spacingBottom={0} gap="None">
        <PosterShelf variant="subscription" header="Continue watching" spacingTop={0} spacingBottom={0} posters={posters}/>
      </Section>
    </Section>
  </>;
}
