import { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SlidePoints } from '@ds/components/SlidePoints';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { SymbolIcon } from '@ds/components/SymbolIcon';

/**
 * ## Page: Churn · Reason
 *
 * Step 2 of 7 of the cancellation flow: one reason out of five, it decides the next offer.
 */
function ChurnReasonScreen() {
  const [reason, setReason] = useState<string | null>(null);
  const check = <SymbolIcon name="success_fill" size={20} />;

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          showTitle
          title="Отмена подписки"
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <Section spacingTop={4} spacingBottom={6} gap="Medium">
        <SlidePoints count={7} activeIndex={1} label="Шаг 2 из 7" />
        <Section sidePadding="None" spacingTop={0} spacingBottom={0} gap="Tight">
          <h1 className="m-0 text-title-s font-bold text-text-base-primary">
            Почему вы хотите отменить подписку?
          </h1>
          <p className="m-0 text-body font-regular text-text-base-secondary">
            Подберём для вас персональное предложение
          </p>
        </Section>
      </Section>
      <Section sidePadding="None" spacingTop={0} spacingBottom={6} gap="None">
        <CellGroup density="subscription" spacingTop={0} spacingBottom={0}>
          <Cell
            title="Слишком дорого"
            style={reason === 'price' ? 'primary' : 'transparent'}
            actionType={reason === 'price' ? 'empty' : 'shevron'}
            trailingView={reason === 'price' ? check : undefined}
            onAction={() => setReason('price')}
            hasDivider
          />
          <Cell
            title="Нечего смотреть"
            style={reason === 'content' ? 'primary' : 'transparent'}
            actionType={reason === 'content' ? 'empty' : 'shevron'}
            trailingView={reason === 'content' ? check : undefined}
            onAction={() => setReason('content')}
            hasDivider
          />
          <Cell
            title="Нет времени смотреть"
            style={reason === 'time' ? 'primary' : 'transparent'}
            actionType={reason === 'time' ? 'empty' : 'shevron'}
            trailingView={reason === 'time' ? check : undefined}
            onAction={() => setReason('time')}
            hasDivider
          />
          <Cell
            title="Смотрю редко"
            style={reason === 'rarely' ? 'primary' : 'transparent'}
            actionType={reason === 'rarely' ? 'empty' : 'shevron'}
            trailingView={reason === 'rarely' ? check : undefined}
            onAction={() => setReason('rarely')}
            hasDivider
          />
          <Cell
            title="Другая причина"
            style={reason === 'other' ? 'primary' : 'transparent'}
            actionType={reason === 'other' ? 'empty' : 'shevron'}
            trailingView={reason === 'other' ? check : undefined}
            onAction={() => setReason('other')}
          />
        </CellGroup>
      </Section>
      <Section spacingTop={0} spacingBottom={8} gap="None">
        <Button
          style="primary"
          size={56}
          fullWidth
          label="Продолжить"
          disabled={reason === null}
          state={reason === null ? 'disabled' : 'idle'}
        />
      </Section>
    </>
  );
}

export { ChurnReasonScreen };
