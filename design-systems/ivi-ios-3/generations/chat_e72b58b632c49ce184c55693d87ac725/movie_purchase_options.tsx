import React from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { SubscriptionPack } from '@ds/components/SubscriptionPack';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Button } from '@ds/components/Button';

type OfferId = 'rent_hd' | 'buy_hd' | 'buy_4k';

type Term = { title: string; subtitle: string; icon: 'rent' | 'security' | 'history' | 'payment' };

type Offer = {
  id: OfferId;
  price: string;
  meta: string;
  subtitle: string;
  statusText: string;
  terms: Term[];
};

const offers: Offer[] = [
  {
    id: 'rent_hd',
    price: '199 ₽',
    meta: 'rent',
    subtitle: 'HD quality\n48 hours to watch',
    statusText: 'Rent',
    terms: [
      { title: '30 days to start watching', subtitle: 'The rental begins when you press Play', icon: 'rent' },
      { title: '48 hours to finish', subtitle: 'Once started, watch as many times as you like within 48 hours', icon: 'history' },
    ],
  },
  {
    id: 'buy_hd',
    price: '499 ₽',
    meta: 'buy',
    subtitle: 'HD quality\nyours forever',
    statusText: 'Buy',
    terms: [
      { title: 'Yours forever', subtitle: 'The movie stays in your library with no time limits', icon: 'security' },
      { title: 'Watch on any device', subtitle: 'Available on your phone, tablet and TV with your ivi account', icon: 'payment' },
    ],
  },
  {
    id: 'buy_4k',
    price: '699 ₽',
    meta: 'buy',
    subtitle: '4K Ultra HD\nyours forever',
    statusText: 'Best quality',
    terms: [
      { title: 'Yours forever in 4K', subtitle: 'The movie stays in your library with no time limits', icon: 'security' },
      { title: 'Watch on any device', subtitle: '4K plays on supported TVs; other devices get the best available quality', icon: 'payment' },
    ],
  },
];

export default function MoviePurchaseOptions() {
  const [selected, setSelected] = React.useState<OfferId>('rent_hd');
  const current = offers.find((offer) => offer.id === selected) ?? offers[0];

  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar
          showStatusBar
          surface="transparent"
          showTitle
          title="Choose an option"
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingTop={0} spacingBottom={0} gap="None">
        <Section sidePadding="Default" spacingTop={12} spacingBottom={0} gap="None">
          <BroadPosterBlock
            loading="eager"
            posterImage="/api/v0/assets/by-global-id/gid_asset_73193e03d52a463b8d0d1e3aa5d26bd7/content"
            title="The Substance"
            subtitle="2024 · Horror, Drama"
            duration="2 h 21 min"
            showPoster
            showDownload={false}
            showAgeBadge
            age="18+"
          />
        </Section>
        <Section sidePadding="None" spacingTop={6} spacingBottom={0} gap="None">
          <div className="flex gap-2 overflow-x-auto px-4">
            {offers.map((offer) => (
              <SubscriptionPack
                key={offer.id}
                price={offer.price}
                meta={offer.meta}
                subtitle={offer.subtitle}
                statusText={offer.statusText}
                style="base"
                hasInfoBadge={false}
                status={offer.id === selected ? 'selected' : 'unselected'}
                onSelect={() => setSelected(offer.id)}
              />
            ))}
          </div>
        </Section>
        <Section sidePadding="None" spacingTop={6} spacingBottom={12} gap="None">
          <CellGroup density="subscription" title="What you get" spacingTop={0} spacingBottom={0}>
            {current.terms.map((term, index) => (
              <Cell
                key={term.title}
                title={term.title}
                subtitle={term.subtitle}
                subtitleLines="two"
                iconSize={20}
                leftSide={<PaymentIcon name={term.icon} size={20} />}
                hasDivider={index < current.terms.length - 1}
              />
            ))}
          </CellGroup>
        </Section>
        <Sticky side="bottom" zIndex={20}>
          <Section background="Primary" sidePadding="Default" spacingTop={3} spacingBottom={6} gap="None">
            <Button
              style="primary"
              size={56}
              fullWidth
              label={`Continue for ${current.price}`}
              onClick={() => undefined}
            />
          </Section>
        </Sticky>
      </Section>
    </>
  );
}
