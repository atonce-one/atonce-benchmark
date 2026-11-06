import React from 'react'
import { Navbar } from '@ds/components/Navbar'
import { Sticky } from '@ds/components/Sticky'
import { Section } from '@ds/components/Section'
import { CellGroup } from '@ds/components/CellGroup'
import { Cell } from '@ds/components/Cell'
import { TextBadge } from '@ds/components/TextBadge'
import { PaymentIcon } from '@ds/components/PaymentIcon'
import { Input } from '@ds/components/Input'
import { Button } from '@ds/components/Button'

export default function DunningUpdatePayment() {
  const [selected, setSelected] = React.useState<'tinkoff' | 'sbp' | 'new'>('tinkoff')
  const [autoRenew, setAutoRenew] = React.useState(true)
  const [cardNumber, setCardNumber] = React.useState('')
  const [expiry, setExpiry] = React.useState('13/24')
  const [cvc, setCvc] = React.useState('')

  const selectedBadge = <TextBadge label="Selected" size="small" variant="beirut" />

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          showTitle
          title="Payment method"
          onBackClick={() => window.history.back()}
        />
      </Sticky>

      <CellGroup title="Saved methods" spacingTop={4} spacingBottom={6}>
        <Cell
          size="regular"
          style="primary"
          title="Sber ··· 4790"
          subtitle="Card expired, payment failed"
          leftSideType="icon"
          leftSide={<PaymentIcon name="card" size={32} />}
          state="disabled"
          trailingView={<TextBadge label="Expired" size="small" variant="rome" />}
        />
        <Cell
          size="regular"
          style="primary"
          title="Tinkoff ··· 1122"
          subtitle="Visa, valid until 08/27"
          leftSideType="icon"
          leftSide={<PaymentIcon name="card" size={32} />}
          trailingView={selected === 'tinkoff' ? selectedBadge : undefined}
          actionType="empty"
          onAction={() => setSelected('tinkoff')}
        />
        <Cell
          size="regular"
          style="primary"
          title="SBP"
          subtitle="Pay via your bank app"
          leftSideType="icon"
          leftSide={<PaymentIcon name="qr_code" size={32} />}
          trailingView={selected === 'sbp' ? selectedBadge : undefined}
          actionType="empty"
          onAction={() => setSelected('sbp')}
        />
        <Cell
          size="regular"
          style="primary"
          title="New card"
          subtitle="Enter card details below"
          leftSideType="icon"
          leftSide={<PaymentIcon name="card_add" size={32} />}
          trailingView={selected === 'new' ? selectedBadge : undefined}
          actionType="empty"
          onAction={() => setSelected('new')}
        />
      </CellGroup>

      <CellGroup title="Add new card" appearance="transparent" spacingBottom={6}>
        <Section sidePadding="None" spacingBottom={0} gap="Small">
          <Input
            floatingLabel
            placeholder="Card number"
            value={cardNumber}
            onChange={setCardNumber}
            type="text"
            inputProps={{ inputMode: 'numeric', autoComplete: 'cc-number' }}
          />
          <Section sidePadding="None" spacingBottom={0} gap="Small" className="grid grid-cols-2">
            <Input
              floatingLabel
              placeholder="MM/YY"
              value={expiry}
              onChange={setExpiry}
              reaction="error"
              hasCaption
              caption="Check the expiry date"
              inputProps={{ inputMode: 'numeric', autoComplete: 'cc-exp' }}
            />
            <Input
              floatingLabel
              placeholder="CVC"
              value={cvc}
              onChange={setCvc}
              type="password"
              inputProps={{ inputMode: 'numeric', autoComplete: 'cc-csc', maxLength: 3 }}
            />
          </Section>
        </Section>
      </CellGroup>

      <Section spacingBottom={6}>
        <Cell
          size="medium"
          style="primary"
          title="Use for auto-renewal"
          subtitle="Next charge 399 ₽ in 30 days"
          actionType="switcher"
          checked={autoRenew}
          onCheckedChange={setAutoRenew}
        />
      </Section>

      <Sticky side="bottom">
        <Section spacingTop={3} spacingBottom={6} gap="Small" background="Primary">
          <Button label="Pay 399 ₽" style="primary" size={56} fullWidth />
          <Section sidePadding="None" spacingBottom={0} gap="Tight" className="flex flex-row items-center justify-center opacity-60">
            <PaymentIcon name="security" size={16} />
            <span className="text-caption">Secure payment. Card details are encrypted</span>
          </Section>
        </Section>
      </Sticky>
    </>
  )
}
