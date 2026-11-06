import React from 'react'
import { Sticky } from '@ds/components/Sticky'
import { Navbar } from '@ds/components/Navbar'
import { Section } from '@ds/components/Section'
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock'
import { CellGroup } from '@ds/components/CellGroup'
import { Cell } from '@ds/components/Cell'
import { PaymentIcon } from '@ds/components/PaymentIcon'
import { Button } from '@ds/components/Button'

export default function MoviePurchaseSuccess() {
  return (
    <div className="flex flex-col">
      <Sticky side="top">
        <Navbar showStatusBar showBackButton={false} showCloseButton closeButtonPosition="right" />
      </Sticky>

      <Navbar
        size="large"
        style="trugu"
        showTitle
        showBackButton={false}
        spacingTop={2}
        spacingBottom={0}
        title="Enjoy the movie!"
      />

      <Section spacingTop={2} spacingBottom={6}>
        <p className="text-body text-text-base-primary opacity-70">
          Payment successful. Your rental is active for 30 days — start watching whenever you like.
        </p>
      </Section>

      <Section spacingTop={0} spacingBottom={6}>
        <BroadPosterBlock
          posterImage="/api/v0/assets/by-global-id/gid_asset_262b72fd435c44c19e373b9702bbf046/content"
          title="Parasite"
          subtitle="2019, South Korea, Thriller"
          duration="132 min"
          showAgeBadge
          age="18+"
          status="success"
          statusText="Available for 30 days"
        />
      </Section>

      <CellGroup title="Receipt" appearance="plate" spacingTop={0} spacingBottom={8}>
        <Cell
          title="Rental, HD"
          subtitle="Amount paid"
          leftSide={<PaymentIcon name="rent" size={20} />}
          leftSideType="icon"
          meta="199 ₽"
          hasDivider
        />
        <Cell
          title="Sber ··· 4790"
          subtitle="Payment method"
          leftSide={<PaymentIcon name="card" size={20} />}
          leftSideType="icon"
          meta="Paid"
        />
      </CellGroup>

      <Section spacingTop={0} spacingBottom={8} gap="Small">
        <Button label="Watch now" style="primary" size={56} fullWidth />
        <Button label="Back to catalog" style="secondaryOverlay" size={56} fullWidth />
      </Section>
    </div>
  )
}
