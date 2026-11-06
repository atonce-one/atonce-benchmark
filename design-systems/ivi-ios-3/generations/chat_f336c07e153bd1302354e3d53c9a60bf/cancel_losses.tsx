import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { ContinueWatching } from '@ds/components/ContinueWatching';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Cancel subscription · step 2 of 7
 *
 * What the viewer loses after cancelling: unfinished series and subscription benefits.
 * One primary «Остаться с Иви», cancellation always visible as the secondary action. No tab bar.
 */
function CancelLossesScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar
          showStatusBar
          surface="opaque"
          showBackButton
          showTitle
          title="Отмена подписки"
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <Section spacingTop={4} spacingBottom={6} gap="Tight">
        <p className="font-sans font-regular text-caption text-text-base-secondary">{'Шаг 2 из\u00A07'}</p>
        <h1 className="font-sans font-bold text-title-s text-text-base-primary">{'Вот что пропадёт без\u00A0подписки'}</h1>
        <p className="font-sans font-regular text-callout text-text-base-secondary">
          {'Недосмотрено 3\u00A0сериала, в\u00A0избранном 24\u00A0тайтла, в\u00A0истории 112\u00A0фильмов и\u00A0серий'}
        </p>
      </Section>
      <ContinueWatching
        header="Вы не досмотрели"
        spacingTop={0}
        spacingBottom={6}
        items={[
          { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 2', remainingTime: 'осталось 12\u00A0мин', progress: 65 },
          { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 5', remainingTime: 'осталось 28\u00A0мин', progress: 35 },
          { posterUrl: '/api/v0/assets/by-global-id/gid_asset_4b2a22bc6a3347f7b10350e1977f0e23/content', title: '13 клиническая', subtitle: 'Сезон 1, серия 3', remainingTime: 'осталось 34\u00A0мин', progress: 20 },
        ]}
      />
      <CellGroup density="subscription" sidePadding="Default" title="Что входит в подписку" spacingTop={0} spacingBottom={2}>
        <Cell title="Тысячи фильмов и сериалов" iconSize={20} actionType="empty" leftSide={<AdvantageIcon name="movies" size={20} />} hasDivider />
        <Cell title="Эксклюзивный контент" subtitle="Можно посмотреть только на Иви" iconSize={20} actionType="empty" leftSide={<AdvantageIcon name="exclusive" size={20} />} hasDivider />
        <Cell title="Без рекламы" iconSize={20} actionType="empty" leftSide={<AdvantageIcon name="no_ads" size={20} />} />
      </CellGroup>
      <Section spacingTop={0} spacingBottom={6} gap="None">
        <p className="font-sans font-regular text-footnote text-text-base-secondary">
          {'История и\u00A0избранное сохранятся в\u00A0аккаунте, а\u00A0доступ к\u00A0фильмам и\u00A0сериалам по\u00A0подписке закроется'}
        </p>
      </Section>
      <Section spacingTop={0} spacingBottom={8} gap="Small">
        <Button style="primary" size={56} fullWidth label="Остаться с Иви" />
        <Button style="secondaryOverlay" size={56} fullWidth label="Продолжить отмену" />
      </Section>
    </>
  );
}

export { CancelLossesScreen };
