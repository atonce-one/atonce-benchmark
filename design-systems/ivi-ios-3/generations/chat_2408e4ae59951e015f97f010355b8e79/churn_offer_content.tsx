import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { PromoCard } from '@ds/components/PromoCard';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Churn · Step 4 — Content offer
 *
 * Personal content offer for the "Нечего смотреть" churn reason: an upcoming premiere
 * picked from the viewing history, a reminder as the single primary action and a quiet cancel.
 */
function ChurnOfferContentScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar
          showStatusBar
          surface="opaque"
          showTitle
          title="Шаг 4 из 7"
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <Section sidePadding="None" spacingTop={4} spacingBottom={0} gap="None">
        <PromoCard
          variant="content"
          density="feed"
          loading="eager"
          imageSrc="/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content"
          badgeText="Премьера 5 декабря"
          title="Скоро выйдет то, что вам понравится"
          text="Новый сезон сериала, который вы досмотрели до конца, и ещё 12 премьер в декабре по вашим жанрам"
        />
      </Section>
      <Section spacingTop={8} spacingBottom={8} gap="Joined">
        <Button style="primary" size={56} fullWidth label="Напомнить о премьере" />
        <Button style="tertiarySubtle" size={56} fullWidth label="Всё равно отменить" />
      </Section>
    </>
  );
}

export { ChurnOfferContentScreen };
