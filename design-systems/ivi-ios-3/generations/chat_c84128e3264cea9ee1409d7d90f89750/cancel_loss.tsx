import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Cancel flow — step 2 of 10
 *
 * Reminds the viewer what disappears with the subscription and offers to stay.
 * «Всё равно отменить» moves on to step 3.
 */
function CancelLossScreen() {
  const goToStep3 = () => {
    window.location.hash = 'cancel_step_3';
  };

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar
          showStatusBar
          surface="opaque"
          size="small"
          showBackButton
          showTitle
          title="Шаг 2 из 10"
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingTop={0} spacingBottom={12} gap="None">
        <SubscriptionHero layout="titleOnly" title="Вот что пропадёт вместе с подпиской" />
        <Section sidePadding="None" spacingTop={5} spacingBottom={0} gap="None">
          <CellGroup density="subscription" spacingBottom={0}>
            <Cell
              title="Тысячи фильмов и сериалов"
              subtitle="Новинки, сериалы, мультфильмы, дорамы и аниме"
              iconSize={20}
              leftSide={<AdvantageIcon name="movies" size={20} />}
              hasDivider
            />
            <Cell
              title="Эксклюзивы Иви"
              subtitle="Премьеры, которые есть только у нас"
              iconSize={20}
              leftSide={<AdvantageIcon name="exclusive" size={20} />}
              hasDivider
            />
            <Cell
              title="Без рекламы"
              subtitle="Ничто не прерывает просмотр"
              iconSize={20}
              leftSide={<AdvantageIcon name="no_ads" size={20} />}
              hasDivider
            />
            <Cell
              title="Качество 4K"
              subtitle="Чёткая картинка на большом экране"
              iconSize={20}
              leftSide={<AdvantageIcon name="quality" size={20} />}
              hasDivider
            />
            <Cell
              title="Детский профиль"
              subtitle="Безопасные мультфильмы и сказки для детей"
              iconSize={20}
              leftSide={<AdvantageIcon name="kids_avatar" size={20} />}
            />
          </CellGroup>
        </Section>
        <Section spacingTop={8} spacingBottom={0} gap="Small">
          <Button style="primary" size={56} fullWidth label="Остаться с Иви" onClick={() => window.history.back()} />
          <Button style="lightOverlay" size={56} fullWidth label="Всё равно отменить" onClick={goToStep3} />
        </Section>
      </Section>
    </>
  );
}

export { CancelLossScreen };
