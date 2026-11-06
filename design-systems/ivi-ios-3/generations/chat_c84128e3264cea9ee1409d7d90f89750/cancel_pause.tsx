import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';

export default function CancelPauseScreen() {
  const [chosen, setChosen] = useState<string | null>(null);
  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showBackButton showTitle title="Шаг 8 из 10"
          onBackClick={() => window.history.back()} />
      </Sticky>

      <Navbar size="large" style="trugu" titleSize="pageLarge" title="Можно не отменять"
        showTitle showBackButton={false} spacingTop={0} spacingBottom={6} />

      <CellGroup title="Вместо отмены" appearance="plate" spacingBottom={6}>
        <Cell size="regular" style="primary" title="Пауза на 1 месяц"
          subtitle="Списаний не будет, подписка вернётся сама"
          actionType="buttonDown"
          buttonText={chosen === 'pause1' ? 'Пауза включена' : 'Поставить на паузу'}
          buttonStyle="primary"
          onAction={() => setChosen('pause1')} />
        <Cell size="regular" style="primary" title="Пауза на 3 месяца"
          subtitle="Отдохните от сериалов и возвращайтесь к новинкам"
          actionType="buttonDown"
          buttonText={chosen === 'pause3' ? 'Пауза включена' : 'Поставить на паузу'}
          buttonStyle="secondaryOverlay"
          onAction={() => setChosen('pause3')} />
        <Cell size="regular" style="primary" title="Отключить автопродление"
          subtitle="Смотрите до конца оплаченного периода"
          actionType="buttonDown"
          buttonText={chosen === 'autorenew' ? 'Автопродление отключено' : 'Отключить'}
          buttonStyle="secondaryOverlay"
          onAction={() => setChosen('autorenew')} />
      </CellGroup>

      <Section spacingBottom={6}>
        <Cell size="regular" style="transparent" title="Всё сохранится"
          subtitle="История просмотров, избранное и профили останутся на месте"
          subtitleLines="two"
          leftSideType="icon" iconSize={32}
          leftSide={<PaymentIcon name="security" size={32} />}
          actionType="empty" />
      </Section>

      <Section spacingBottom={8}>
        <Button label="Всё равно отменить" style="tertiary" size={48} fullWidth
          href="./cancel_confirm" />
      </Section>
    </>
  );
}

export { CancelPauseScreen };
