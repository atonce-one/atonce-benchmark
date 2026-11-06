import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Cell } from '@ds/components/Cell';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { PaymentIcon } from '@ds/components/PaymentIcon';

/**
 * ## Page: Savings
 * Savings account: success toast after a top-up, balance card with actions,
 * interest stats and the Auto-save entry row.
 */
function SavingsScreen() {
  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton showTitle title="Savings"
        onBackClick={() => window.history.back()} />
    </Sticky>

    <Section spacingTop={2} spacingBottom={4}>
      <Button style="success" size={48} fullWidth textAlign="left" iconMode="withIcon"
        icon={<SymbolIcon name="check" size={20} color="currentColor" />}
        label="You added $1.00 to General Savings" />
    </Section>

    <Section spacingBottom={6}>
      <Section background="Secondary" className="rounded-lg" spacingTop={6} spacingBottom={6} gap="Medium">
        <Section sidePadding="None" spacingBottom={0} gap="Tight">
          <p className="font-sans text-title-xl font-bold text-text-base-primary">$2.00</p>
          <p className="font-sans text-body font-medium text-text-base-primary">Current APY: 3.50%</p>
          <p className="font-sans text-caption text-text-base-secondary">Banking services provided by Synchrony Bank</p>
        </Section>
        <div className="flex gap-2 w-full">
          <div className="flex-1 min-w-0">
            <Button style="primary" size={48} fullWidth label="Add Money" />
          </div>
          <div className="flex-1 min-w-0">
            <Button style="secondaryOverlay" size={48} fullWidth label="Transfer" />
          </div>
        </div>
      </Section>
    </Section>

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Watch your interest grow" size="section" composition="chep"
        subheader="Learn how" arrowMode="outsideTitle" />
      <Section sidePadding="None" spacingBottom={0} gap="Joined">
        <Cell size="regular" style="primary" title="Pending" meta="$0.00" actionType="empty"
          leftSideType="icon" iconSize={20} leftSide={<DefaultIcon name="clock" size={20} />} />
        <Cell size="regular" style="primary" title="Lifetime" meta="$0.00" actionType="empty"
          leftSideType="icon" iconSize={20} leftSide={<PaymentIcon name="history" size={20} />} />
      </Section>
    </Section>

    <Section spacingBottom={6}>
      <Cell size="regular" style="primary" title="Set up Auto-save" subtitle="Automate your savings"
        actionType="shevron" leftSideType="icon" iconSize={20}
        leftSide={<DefaultIcon name="refresh" size={20} />} />
    </Section>
  </>;
}

export { SavingsScreen };
