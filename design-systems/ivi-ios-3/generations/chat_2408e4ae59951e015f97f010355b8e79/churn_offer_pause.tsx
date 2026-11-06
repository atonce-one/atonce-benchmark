import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { TextBadge } from '@ds/components/TextBadge';
import { Button } from '@ds/components/Button';
import { PlayerIcon } from '@ds/components/PlayerIcon';

/**
 * ## Page: Churn · Step 5 — Pause instead of cancel
 *
 * Personalised offer for the «Нет времени смотреть» reason: freeze the subscription
 * for a month without charges, keeping history, watchlist and recommendations.
 */
function ChurnOfferPauseScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar
          showStatusBar
          surface="opaque"
          showBackButton
          showTitle
          title="Шаг 5 из 7"
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <Section spacingTop={8} spacingBottom={12} gap="Wide">
        <div className="flex flex-col items-center gap-8 text-center">
          <div className="flex items-center justify-center rounded-full bg-surface-base-plate p-14">
            <div className="flex items-center justify-center rounded-full bg-surface-brand-primary p-10 text-text-base-primary">
              <PlayerIcon name="pause" size={72} />
            </div>
          </div>
          <div className="flex flex-col items-center gap-3">
            <TextBadge label="Бесплатно" appearance="solid" size="medium" />
            <h1 className="font-sans font-bold text-title-s text-text-base-primary">
              Поставьте подписку на&nbsp;паузу
            </h1>
            <p className="font-sans font-regular text-body-relaxed text-text-base-secondary">
              Заморозим на&nbsp;1&nbsp;месяц без списаний. История просмотров, «Смотреть позже» и&nbsp;рекомендации сохранятся
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Button label="Приостановить на месяц" style="primary" size={56} fullWidth />
          <Button label="Нет, отменить" style="tertiarySubtle" size={56} fullWidth />
        </div>
      </Section>
    </>
  );
}

export { ChurnOfferPauseScreen };
