import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { PosterShelf } from '@ds/components/PosterShelf';
import { CandidateRetentionMessage } from './components/CandidateRetentionMessage';
import { CandidateRetentionActions } from './components/CandidateRetentionActions';

type Reason = 'expensive' | 'nothing' | 'tech';

function readReason(): Reason {
  if (typeof window === 'undefined') return 'expensive';
  const value = new URLSearchParams(window.location.search).get('reason');
  if (value === 'nothing' || value === 'tech') return value;
  return 'expensive';
}

function CancelOfferScreen() {
  const [reason] = useState<Reason>(readReason);

  const goBack = () => window.history.back();
  const continueCancel = () => window.location.assign('./cancel_pause');

  const description =
    reason === 'expensive'
      ? 'Оставьте подписку дешевле — все фильмы и сериалы останутся с вами'
      : reason === 'nothing'
        ? 'Подобрали фильмы по вашей истории и собрали ближайшие премьеры'
        : 'Опишите проблему — поддержка ответит и поможет разобраться';

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar showStatusBar showBackButton surface="opaque" onBackClick={goBack} />
      </Sticky>

      <CandidateRetentionMessage
        icon="none"
        title="Специальное предложение для вас"
        description={description}
        spacingTop={4}
        spacingBottom={4}
      />

      {reason === 'expensive' && (
        <CellGroup density="subscription" appearance="outlined" sidePadding="Default" spacingTop={2} spacingBottom={0}>
          <Cell
            title="3 месяца за полцены"
            subtitle="Скидка подключится к текущей подписке"
            promoText="−50%"
            promoNote="потом 399 ₽ в месяц"
            actionType="buttonDown"
            buttonText="Подключить скидку"
            onAction={goBack}
            hasDivider
          />
          <Cell
            title="Тариф дешевле"
            subtitle="Фильмы и сериалы Иви без доплаты за дополнительные опции"
            promoText="199 ₽"
            promoNote="в месяц"
            promoIcon={null}
            actionType="buttonDown"
            buttonText="Перейти на тариф"
            buttonStyle="secondaryOverlay"
            onAction={goBack}
          />
        </CellGroup>
      )}

      {reason === 'nothing' && (
        <>
          <PosterShelf
            header="Подобрали по вашей истории"
            spacingTop={2}
            spacingBottom={0}
            posters={[
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: 'Постер фильма' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: 'Постер сериала' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: 'Постер фильма' }
            ]}
          />
          <PosterShelf
            variant="subscription"
            header="Скоро на Иви"
            spacingTop={8}
            spacingBottom={0}
            posters={[
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_606b7ee6d31b477389a49c8cd0e722d7/content', alt: 'Далёкий город 2' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_519541c55773480db30e05c67806cb94/content', alt: 'Партизаны' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_78e9dce0660342538a75767850bae2d4/content', alt: 'Премьера на Иви' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_cdc34aeec1154fc480d6d32fd8279b23/content', alt: 'Премьера на Иви' }
            ]}
          />
        </>
      )}

      {reason === 'tech' && (
        <CellGroup density="subscription" sidePadding="Default" spacingTop={2} spacingBottom={0}>
          <Cell
            title="Написать в поддержку"
            subtitle="Ответим в чате в течение нескольких минут"
            actionType="shevron"
            onAction={goBack}
          />
        </CellGroup>
      )}

      <CandidateRetentionActions
        primaryLabel="Остаться с Иви"
        onPrimary={goBack}
        secondaryLabel="Нет, продолжить отмену"
        onSecondary={continueCancel}
        spacingTop={8}
        spacingBottom={6}
      />
    </>
  );
}

export default CancelOfferScreen;
export { CancelOfferScreen };
