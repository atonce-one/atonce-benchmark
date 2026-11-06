import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { Button } from '@ds/components/Button';

type Step = 'confirm' | 'stayed' | 'cancelled';

export default function CancelConfirm() {
  const [step, setStep] = useState<Step>('confirm');
  const isResult = step !== 'confirm';

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar
          showStatusBar
          surface="opaque"
          showTitle
          title={isResult ? 'Шаг 10 из 10' : 'Шаг 9 из 10'}
          onBackClick={() => (isResult ? setStep('confirm') : window.history.back())}
        />
      </Sticky>

      {step === 'confirm' && (
        <Section background="Primary" sidePadding="None" spacingTop={4} spacingBottom={12} gap="None">
          <SubscriptionHero layout="titleOnly" brand="ivi" title="Точно отменить?" />
          <Section sidePadding="Default" spacingTop={5} spacingBottom={0} gap="Joined">
            <CellGroup density="subscription" spacingBottom={0}>
              <Cell
                title={'Доступ сохранится до\u00a030\u00a0ноября'}
                subtitle="Потом подписка не продлится"
                actionType="empty"
                hasDivider
              />
              <Cell
                title="Пропадут эксклюзивные фильмы и сериалы"
                iconSize={20}
                leftSide={<SymbolIcon name="warning" size={20} />}
                actionType="empty"
                hasDivider
              />
              <Cell
                title="Вернётся реклама"
                iconSize={20}
                leftSide={<SymbolIcon name="warning" size={20} />}
                actionType="empty"
                hasDivider
              />
              <Cell
                title={'Не\u00a0будет новинок в\u00a04K и\u00a0HDR'}
                iconSize={20}
                leftSide={<SymbolIcon name="warning" size={20} />}
                actionType="empty"
              />
            </CellGroup>
          </Section>
          <Section spacingTop={8} spacingBottom={0} gap="Small">
            <Button style="primary" size={48} fullWidth label="Остаться с Иви" onClick={() => setStep('stayed')} />
            <Button style="secondaryOverlay" size={48} fullWidth label="Отменить подписку" onClick={() => setStep('cancelled')} />
          </Section>
        </Section>
      )}

      {step === 'stayed' && (
        <Section background="Primary" sidePadding="None" spacingTop={12} spacingBottom={12} gap="Medium">
          <Section spacingTop={0} spacingBottom={0} gap="None">
            <SymbolIcon name="success_round" size={72} />
          </Section>
          <SubscriptionHero layout="titleOnly" brand="ivi" title="Отлично, вы остаётесь с Иви" />
          <Section spacingTop={6} spacingBottom={0} gap="Small">
            <Button style="primary" size={48} fullWidth label="К фильмам" />
          </Section>
        </Section>
      )}

      {step === 'cancelled' && (
        <Section background="Primary" sidePadding="None" spacingTop={4} spacingBottom={12} gap="None">
          <SubscriptionHero layout="titleOnly" brand="ivi" title="Подписка отменена" />
          <Section sidePadding="Default" spacingTop={5} spacingBottom={0} gap="Joined">
            <CellGroup density="subscription" spacingBottom={0}>
              <Cell
                title={'Доступ сохранится до\u00a030\u00a0ноября'}
                subtitle="До этого дня всё работает как раньше"
                actionType="empty"
              />
            </CellGroup>
          </Section>
          <Section spacingTop={8} spacingBottom={0} gap="Small">
            <Button style="primary" size={48} fullWidth label="Вернуть подписку" onClick={() => setStep('confirm')} />
          </Section>
        </Section>
      )}
    </>
  );
}

export { CancelConfirm };
