import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { ContinueWatching } from '@ds/components/ContinueWatching';
import { PosterShelf } from '@ds/components/PosterShelf';
import { CandidateRetentionMessage } from './components/CandidateRetentionMessage';
import { CandidateRetentionActions } from './components/CandidateRetentionActions';

function CancelLossesScreen() {
  const goBack = () => window.history.back();
  const goToReason = () => {
    window.location.href = './cancel_reason';
  };

  return (
    <>
      <Sticky side="top" zIndex={20} stackChildren={false}>
        <Navbar
          showStatusBar
          surface="opaque"
          showBackButton
          showTitle
          title="Отмена подписки"
          onBackClick={goBack}
        />
      </Sticky>
      <CandidateRetentionMessage
        icon="none"
        title="Вы уверены? Без подписки вы потеряете…"
        description="Начатые фильмы, списки и новинки станут недоступны"
        spacingTop={4}
        spacingBottom={4}
      />
      <ContinueWatching
        header="Вы начали смотреть"
        spacingTop={2}
        spacingBottom={0}
        items={[
          {
            posterUrl: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content',
            title: 'Во все тяжкие',
            subtitle: '1 сезон, 8 серия',
            remainingTime: 'Осталось 12 мин',
            progress: 65,
          },
          {
            posterUrl: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content',
            title: 'Интерстеллар',
            subtitle: '2014',
            remainingTime: 'Осталось 28 мин',
            progress: 35,
          },
          {
            posterUrl: '/api/v0/assets/by-global-id/gid_asset_606b7ee6d31b477389a49c8cd0e722d7/content',
            title: 'Далёкий город 2',
            subtitle: '1 сезон, 3 серия',
            remainingTime: 'Осталось 18 мин',
            progress: 42,
          },
        ]}
      />
      <PosterShelf
        header="Буду смотреть"
        spacingTop={8}
        spacingBottom={0}
        posters={[
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: 'Постер из списка «Буду смотреть»' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: 'Постер из списка «Буду смотреть»' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: 'Постер из списка «Буду смотреть»' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: 'Постер из списка «Буду смотреть»' },
        ]}
      />
      <PosterShelf
        header="Новинки этой недели"
        spacingTop={8}
        spacingBottom={0}
        posters={[
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_606b7ee6d31b477389a49c8cd0e722d7/content', alt: 'Далёкий город 2' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_519541c55773480db30e05c67806cb94/content', alt: 'Партизаны' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_78e9dce0660342538a75767850bae2d4/content', alt: 'Новинка недели' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_cdc34aeec1154fc480d6d32fd8279b23/content', alt: 'Новинка недели' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_c20596c267da4600ae5e1eada8a2a157/content', alt: 'Камбэк' },
        ]}
      />
      <CandidateRetentionActions
        primaryLabel="Остаться с Иви"
        onPrimary={goBack}
        secondaryLabel="Всё равно отменить"
        onSecondary={goToReason}
        emphasis="stay"
        spacingTop={10}
        spacingBottom={8}
      />
    </>
  );
}

export { CancelLossesScreen };
