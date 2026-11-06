import { useState } from 'react';
import type { ComponentProps } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionPlanPicker } from '@ds/components/SubscriptionPlanPicker';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Cancel alternatives
 *
 * Шаг 6 из 7 сценария удержания: годовая оплата вместо отмены, помощь поддержки
 * при технических проблемах и второстепенная кнопка отмены.
 */
function CancelAlternativesScreen() {
  const [plan, setPlan] = useState('year');
  const plans: ComponentProps<typeof SubscriptionPlanPicker>['plans'] = [
    { id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2 990 ₽ раз в год', style: 'sale', statusText: 'скидка 37%', hasInfoBadge: false, actionText: 'Перейти на год за 2 990 ₽' },
    { id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'текущий тариф', style: 'success', statusText: 'активна', actionText: 'Оставить текущий тариф' },
  ];
  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar showStatusBar surface="opaque" showBackButton backButtonText="Назад" onBackClick={() => window.history.back()} />
      </Sticky>
      <Section spacingTop={4} spacingBottom={0} gap="Tight">
        <p className="text-caption font-medium text-text-base-secondary">Шаг 6 из 7</p>
        <h1 className="text-title-s font-bold text-text-base-primary">Подберём вариант удобнее</h1>
      </Section>
      <Section sidePadding="None" spacingTop={5} spacingBottom={8} gap="None">
        <SubscriptionPlanPicker plans={plans} value={plan} onChange={setPlan} paymentText="Сбер ··· 4790" />
      </Section>
      <Section spacingTop={0} spacingBottom={0} gap="None">
        <CellGroup density="subscription" spacingTop={0} spacingBottom={0}>
          <Cell
            title="Написать в поддержку"
            subtitle="Поможем с техническими проблемами"
            iconSize={20}
            leftSide={<DefaultIcon name="support" size={20} />}
            actionType="shevron"
          />
        </CellGroup>
      </Section>
      <Section spacingTop={8} spacingBottom={8} gap="None">
        <Button size={48} style="secondaryOverlay" label="Всё равно отменить" fullWidth />
      </Section>
    </>
  );
}

export { CancelAlternativesScreen };
