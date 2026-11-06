import React from 'react'
import { Sticky } from '@ds/components/Sticky'
import { Navbar } from '@ds/components/Navbar'
import { Section } from '@ds/components/Section'
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock'
import { CellGroup } from '@ds/components/CellGroup'
import { Cell } from '@ds/components/Cell'
import { PaymentIcon } from '@ds/components/PaymentIcon'
import { Button } from '@ds/components/Button'
import { TextBadge } from '@ds/components/TextBadge'

type Method = 'sber' | 'applePay' | 'newCard'

export default function MoviePayment() {
  const [method, setMethod] = React.useState<Method>('sber')

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar showStatusBar surface="opaque" title="Payment" showTitle showBackButton onBackClick={() => window.history.back()} />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingTop={0} spacingBottom={0} gap="None">
        <Section spacingTop={4} spacingBottom={0} gap="Small">
          <BroadPosterBlock
            posterImage="/api/v0/assets/by-global-id/gid_asset_262b72fd435c44c19e373b9702bbf046/content"
            title="Parasite"
            subtitle="2019, South Korea, Thriller"
            duration="2 h 12 min"
            status="default"
            statusText="Rent for 48 hours in HD"
            showAgeBadge
            age="18+"
          />
        </Section>
        <Section sidePadding="None" spacingTop={6} spacingBottom={0} gap="None">
          <CellGroup density="subscription" title="Order" spacingTop={0} spacingBottom={0}>
            <Cell title="Rent HD" subtitle="48 hours to watch after you start" iconSize={20} leftSide={<PaymentIcon name="rent" size={20} />} meta="199 ₽" hasDivider />
            <Cell title="Discount" iconSize={20} leftSide={<PaymentIcon name="sale" size={20} />} meta="0 ₽" hasDivider />
            <Cell title="Total" size="regular" trailingView={<TextBadge appearance="solid" variant="beirut" size="large" label="199 ₽" />} />
          </CellGroup>
        </Section>
        <Section sidePadding="None" spacingTop={6} spacingBottom={0} gap="None">
          <CellGroup density="subscription" title="Payment method" spacingTop={0} spacingBottom={0}>
            <Cell
              title="Sber ··· 4790"
              subtitle="Saved card"
              iconSize={20}
              leftSide={<PaymentIcon name="card" size={20} />}
              actionType="switcher"
              checked={method === 'sber'}
              onCheckedChange={() => setMethod('sber')}
              hasDivider
            />
            <Cell
              title="Apple Pay"
              iconSize={20}
              leftSide={<PaymentIcon name="payment" size={20} />}
              actionType="switcher"
              checked={method === 'applePay'}
              onCheckedChange={() => setMethod('applePay')}
              hasDivider
            />
            <Cell
              title="Add a new card"
              subtitle={method === 'newCard' ? 'Card details on the next step' : undefined}
              iconSize={20}
              leftSide={<PaymentIcon name="card_add" size={20} />}
              actionType="switcher"
              checked={method === 'newCard'}
              onCheckedChange={() => setMethod('newCard')}
            />
          </CellGroup>
        </Section>
        <Section sidePadding="None" spacingTop={6} spacingBottom={12} gap="None">
          <CellGroup density="subscription" spacingTop={0} spacingBottom={0}>
            <Cell title="Promo code" subtitle="Have a code? Enter it here" iconSize={20} leftSide={<PaymentIcon name="discount" size={20} />} actionType="shevron" />
          </CellGroup>
        </Section>
        <Sticky side="bottom" zIndex={20}>
          <Section background="Primary" spacingTop={3} spacingBottom={6} gap="Tight">
            <Button style="primary" size={56} fullWidth label="Pay 199 ₽" />
            <p className="text-center text-footnote text-text-base-tertiary">
              199 ₽ will be charged once. The rental lasts 48 hours after you start watching.
            </p>
          </Section>
        </Sticky>
      </Section>
    </>
  )
}
