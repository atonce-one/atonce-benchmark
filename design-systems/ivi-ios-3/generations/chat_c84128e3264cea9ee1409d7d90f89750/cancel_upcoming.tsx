import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Button } from '@ds/components/Button';

function CancelUpcomingScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20} stackChildren={false}>
        <Navbar style="trugu"
          showStatusBar
          surface="transparent"
          showTitle
          title="Шаг 4 из 10"
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          layout="single"
          title="Скоро на Иви"
          posters={[
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' },
          ]}
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
        />
        <Section sidePadding="None" spacingTop={12} spacingBottom={0} gap="None">
          <PosterShelf
            variant="subscription"
            header="Премьеры этого месяца"
            spacingTop={2}
            spacingBottom={0}
            posters={[
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_606b7ee6d31b477389a49c8cd0e722d7/content', alt: 'Далёкий город 2' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_519541c55773480db30e05c67806cb94/content', alt: 'Партизаны' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_78e9dce0660342538a75767850bae2d4/content', alt: 'Премьера месяца' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_cdc34aeec1154fc480d6d32fd8279b23/content', alt: 'Новинка в подписке' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: 'Скоро на Иви' },
            ]}
          />
        </Section>
        <Section spacingTop={12} spacingBottom={8} gap="Small">
          <Button style="primary" size={48} fullWidth label="Не хочу пропустить" onClick={() => window.history.back()} />
          <Button style="tertiary" size={48} fullWidth label="Продолжить отмену" href="./cancel_step_5" />
        </Section>
      </Section>
    </>
  );
}

export { CancelUpcomingScreen };
export default CancelUpcomingScreen;
