import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateRetentionPrompt } from './components/CandidateRetentionPrompt';

type RetentionLossProps = {
  onStay?: () => void;
  onContinueCancel?: () => void;
};

/**
 * ## Page: Retention loss
 *
 * Step 1 of the cancel-retention flow: what the user loses after cancelling.
 * onStay returns back; onContinueCancel leads to retention_reason via the host.
 */
function RetentionLossScreen({ onStay, onContinueCancel }: RetentionLossProps) {
  const heroPosters = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: '' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: '' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: '' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: '' }
  ];

  const handleStay = () => {
    onStay?.();
    window.history.back();
  };

  const handleContinueCancel = () => {
    onContinueCancel?.();
  };

  return <>
    <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
      <Navbar showStatusBar surface="transparent" onBackClick={() => window.history.back()} />
    </Sticky>
    <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
      <SubscriptionHero posters={heroPosters} artworkMode="figmaFan" glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content" />
      <CandidateRetentionPrompt
        title="Уверены, что хотите уйти?"
        subtitle="Подписка действует до 30 ноября"
        primaryActionText=""
        secondaryActionText=""
        spacingTop={5}
        spacingBottom={0}
      />
      <CellGroup density="subscription" title="Вы потеряете" titlePlacement="inside" titleTone="error" sidePadding="Default" spacingTop={6} spacingBottom={0}>
        <Cell title="Просмотр без рекламы" subtitle="Фильмы и сериалы без пауз на рекламу"
          iconSize={20} leftSide={<AdvantageIcon name="no_ads" size={20} />} actionType="empty" hasDivider />
        <Cell title="Эксклюзивный контент" subtitle="Можно посмотреть только на Иви"
          iconSize={20} leftSide={<AdvantageIcon name="exclusive" size={20} />} actionType="empty" hasDivider />
        <Cell title="Качество 4K" subtitle="Фильмы и сериалы в максимальном качестве"
          iconSize={20} leftSide={<AdvantageIcon name="quality" size={20} />} actionType="empty" />
      </CellGroup>
      <CandidateRetentionPrompt
        title=""
        subtitle=""
        primaryActionText="Остаться с Иви"
        onPrimaryAction={handleStay}
        secondaryActionText="Продолжить отмену"
        onSecondaryAction={handleContinueCancel}
        secondaryTone="destructive"
        spacingTop={8}
        spacingBottom={12}
      />
    </Section>
    <Sticky side="bottom"><TabBarApp variant="indicatorOnly" /></Sticky>
  </>;
}

export default RetentionLossScreen;
export { RetentionLossScreen };
