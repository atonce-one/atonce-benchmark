import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';

const AGE_LABELS = ['0+', '6+', '12+', '16+', '18+'];
const LIMIT_LABELS = ['30 min', '1 h', '2 h', '3 h', 'No limit'];

function RestrictionsSettingsScreen() {
  const [ageIndex, setAgeIndex] = useState(1);
  const [limitIndex, setLimitIndex] = useState(2);
  const [blocked, setBlocked] = useState<string[]>(['Monster Night', 'Space Raiders']);
  const [bedtime, setBedtime] = useState(true);
  const [dirty, setDirty] = useState(false);

  const markDirty = () => setDirty(true);

  const handleAge = (index: number) => {
    setAgeIndex(index);
    markDirty();
  };

  const handleLimit = (index: number) => {
    setLimitIndex(index);
    markDirty();
  };

  const handleUnblock = (title: string) => {
    setBlocked((list) => list.filter((t) => t !== title));
    markDirty();
  };

  const handleBedtime = (checked: boolean) => {
    setBedtime(checked);
    markDirty();
  };

  const handleSave = () => {
    window.location.href = './pin_confirm_sheet';
  };

  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()} />
      </Sticky>

      <Navbar size="large" style="trugu" titleSize="pageLarge" title="Restrictions"
        showTitle showBackButton={false} spacingTop={0} spacingBottom={6} />

      <Section gap="Medium" spacingBottom={0}>
        <BlockHeader header="Age rating" size="section" />
      </Section>
      <CategoryTabs
        spacingTop={3}
        spacingBottom={6}
        onItemClick={handleAge}
        items={AGE_LABELS.map((label, i) => ({
          label,
          status: i === ageIndex ? 'selected' : 'idle',
          showIcon: false,
        }))}
      />

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="Blocked titles" size="section" />
        <Section sidePadding="None" spacingBottom={0} gap="Joined">
          {blocked.map((title) => (
            <Cell key={title} size="medium" style="primary" title={title}
              actionType="buttonRight" buttonText="Unblock"
              onAction={() => handleUnblock(title)} />
          ))}
          <Cell size="medium" style="primary" title="Add title" actionType="shevron" />
        </Section>
      </Section>

      <Section gap="Medium" spacingBottom={0}>
        <BlockHeader header="Daily limit" size="section" />
      </Section>
      <CategoryTabs
        spacingTop={3}
        spacingBottom={3}
        onItemClick={handleLimit}
        items={LIMIT_LABELS.map((label, i) => ({
          label,
          status: i === limitIndex ? 'selected' : 'idle',
          showIcon: false,
        }))}
      />
      <Section gap="Joined" spacingBottom={6}>
        <Cell size="medium" style="primary" title="Daily limit"
          meta={LIMIT_LABELS[limitIndex]} actionType="empty" />
      </Section>

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="Bedtime" size="section" />
        <Section sidePadding="None" spacingBottom={0} gap="Joined">
          <Cell size="medium" style="primary" title="Bedtime" actionType="switcher"
            checked={bedtime} onCheckedChange={handleBedtime} />
          <Cell size="medium" style="primary" title="21:00 – 07:00" actionType="shevron"
            state={bedtime ? 'idle' : 'disabled'} />
        </Section>
      </Section>

      <Section spacingTop={2} spacingBottom={8}>
        <Button style="primary" size={56} fullWidth label="Save changes"
          disabled={!dirty} state={dirty ? 'idle' : 'disabled'} onClick={handleSave} />
      </Section>
    </>
  );
}

export default RestrictionsSettingsScreen;
export { RestrictionsSettingsScreen };
