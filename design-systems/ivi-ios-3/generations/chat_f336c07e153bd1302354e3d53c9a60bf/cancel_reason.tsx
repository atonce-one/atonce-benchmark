import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Cancel subscription · reason
 *
 * Step 1 of 7 of the ivi cancellation flow: the viewer picks one reason for leaving.
 * One primary «Продолжить» (disabled until a reason is chosen) and an always visible
 * tertiary «Всё равно отменить». No tab bar.
 */
function CancelReasonScreen() {
  const [reason, setReason] = useState<string | null>(null);
  const mark = (id: string) =>
    reason === id ? <SymbolIcon name="selected" size={20} /> : undefined;

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          surface="opaque"
          showBackButton
          showTitle
          title="Отмена подписки"
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <Section spacingTop={4} spacingBottom={0} gap="Tight">
        <p className="m-0 text-caption font-regular text-text-base-tertiary">Шаг 1 из 7</p>
        <h1 className="m-0 text-title-s font-bold text-text-base-primary">Почему вы решили уйти?</h1>
      </Section>
      <CellGroup density="subscription" sidePadding="Default" spacingTop={6} spacingBottom={0}>
        <Cell title="Дорого" actionType="empty" trailingView={mark('price')} onAction={() => setReason('price')} hasDivider />
        <Cell title="Нечего смотреть" actionType="empty" trailingView={mark('content')} onAction={() => setReason('content')} hasDivider />
        <Cell title="Мало времени" actionType="empty" trailingView={mark('time')} onAction={() => setReason('time')} hasDivider />
        <Cell title="Технические проблемы" actionType="empty" trailingView={mark('tech')} onAction={() => setReason('tech')} hasDivider />
        <Cell title="Перехожу на другой сервис" actionType="empty" trailingView={mark('other')} onAction={() => setReason('other')} />
      </CellGroup>
      <Section spacingTop={8} spacingBottom={8} gap="Small">
        <Button
          size={56}
          style="primary"
          fullWidth
          label="Продолжить"
          disabled={reason === null}
          state={reason === null ? 'disabled' : 'idle'}
        />
        <Button size={56} style="tertiary" fullWidth label="Всё равно отменить" />
      </Section>
    </>
  );
}

export { CancelReasonScreen };
