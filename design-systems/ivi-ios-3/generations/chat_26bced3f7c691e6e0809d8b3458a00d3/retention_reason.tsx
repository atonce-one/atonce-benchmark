import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateCancelReasonPicker } from './components/CandidateCancelReasonPicker';

/**
 * ## Page: Retention — reason
 *
 * Step 2 of 4 in the cancellation retention flow: one single-choice survey and one continue button.
 * The chosen reason is passed to retention_offer, which picks a matching offer.
 */
function RetentionReasonScreen() {
  const [reason, setReason] = useState<string | undefined>(undefined);

  return (
    <>
      <Sticky side="top" zIndex={20} stackChildren={false}>
        <Navbar
          showStatusBar
          surface="opaque"
          showBackButton
          showTitle
          title="Отмена подписки"
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <CandidateCancelReasonPicker
        title="Почему вы уходите?"
        options={[
          { id: 'expensive', label: 'Дорого' },
          { id: 'nothing-to-watch', label: 'Нечего смотреть' },
          { id: 'no-time', label: 'Мало времени' },
          { id: 'tech', label: 'Технические проблемы' },
          { id: 'other', label: 'Другое' },
        ]}
        value={reason}
        onChange={setReason}
        continueText="Продолжить"
        onContinue={(id) => {
          window.location.href = 'retention_offer?reason=' + encodeURIComponent(id);
        }}
        spacingTop={4}
      />
      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export { RetentionReasonScreen };
