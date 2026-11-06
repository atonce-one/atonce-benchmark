import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { AgeBadge } from '@ds/components/AgeBadge';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Kids profile — Age rating
 * Step 3 of 5. The parent picks one age rating that limits what the kids profile can see.
 */
function KidsProfileAgeScreen() {
  const [age, setAge] = useState<'0+' | '6+' | '12+'>('6+');

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton showTitle title="Age" onBackClick={() => window.history.back()} />
    </Sticky>

    <Section gap="Medium" spacingTop={4} spacingBottom={6}>
      <BlockHeader header="How old is Mia?" size="section" composition="chep"
        subheader="We'll only show titles suitable for this age" />
      <CellGroup sidePadding="None" spacingTop={0} spacingBottom={0} gap="Joined">
        <button type="button" aria-pressed={age === '0+'} onClick={() => setAge('0+')} className="block w-full text-left">
          <Cell size="regular" style="primary" subtitleLines="two" actionType="empty"
            leftSide={<AgeBadge age="0+" />}
            title="Up to 5 years" subtitle="Cartoons and shows for the youngest"
            trailingView={age === '0+' ? <SymbolIcon name="check" size={20} /> : undefined} />
        </button>
        <button type="button" aria-pressed={age === '6+'} onClick={() => setAge('6+')} className="block w-full text-left">
          <Cell size="regular" style="primary" subtitleLines="two" actionType="empty"
            leftSide={<AgeBadge age="6+" />}
            title="6–11 years" subtitle="Adventure, animation and family films"
            trailingView={age === '6+' ? <SymbolIcon name="check" size={20} /> : undefined} />
        </button>
        <button type="button" aria-pressed={age === '12+'} onClick={() => setAge('12+')} className="block w-full text-left">
          <Cell size="regular" style="primary" subtitleLines="two" actionType="empty"
            leftSide={<AgeBadge age="12+" />}
            title="12 and older" subtitle="Teen series and films, no harsh scenes"
            trailingView={age === '12+' ? <SymbolIcon name="check" size={20} /> : undefined} />
        </button>
      </CellGroup>
    </Section>

    <Sticky side="bottom">
      <Section spacingTop={3} spacingBottom={8}>
        <Button style="primary" size={48} fullWidth label="Continue" />
      </Section>
    </Sticky>
  </>;
}

export default KidsProfileAgeScreen;
export { KidsProfileAgeScreen };
