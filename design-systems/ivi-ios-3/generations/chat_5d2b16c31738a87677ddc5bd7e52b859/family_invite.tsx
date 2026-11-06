import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SharingIcon } from '@ds/components/SharingIcon';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { OtherIcon } from '@ds/components/OtherIcon';

/**
 * ## Page: Invite a member
 *
 * Sheet opened from the family plan overview: an invitation glyph, a short headline,
 * the free seats line and three ways to send the invite.
 */
function FamilyInviteScreen() {
  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showNavigation
          showTitle
          title="Invite a member"
          showBackButton={false}
          showExtraButton
          extraButtonIcon="close"
          onExtraClick={() => window.history.back()}
        />
      </Sticky>

      <Section spacingTop={6} spacingBottom={6} gap="Small">
        <SharingIcon name="invitation" size={64} />
        <h1 className="font-sans font-bold text-title-s text-text-base-primary">Invite your family</h1>
        <p className="font-sans font-regular text-body text-text-base-secondary">3 seats free</p>
      </Section>

      <CellGroup
        appearance="plate"
        sidePadding="Default"
        spacingBottom={6}
        footer="Link works for 7 days"
        footerInset="text"
      >
        <Cell
          size="regular"
          style="primary"
          title="Share link"
          subtitle="ivi.ru/family/joinAB12"
          leftSideType="icon"
          leftSide={<DefaultIcon name="share" size={20} />}
          actionType="buttonRight"
          buttonText="Copy"
          buttonStyle="secondaryOverlay"
          onAction={() => navigator.clipboard?.writeText('https://ivi.ru/family/joinAB12')}
          hasDivider
        />
        <Cell
          size="medium"
          style="primary"
          title="SMS"
          leftSideType="icon"
          leftSide={<OtherIcon name="message" size={20} />}
          actionType="shevron"
          hasDivider
        />
        <Cell
          size="medium"
          style="primary"
          title="Email"
          leftSideType="icon"
          leftSide={<DefaultIcon name="email" size={20} />}
          actionType="shevron"
        />
      </CellGroup>
    </>
  );
}

export { FamilyInviteScreen };
