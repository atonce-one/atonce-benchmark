import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { Widget } from '@ds/components/Widget';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';

type Reason = 'expensive' | 'nothing' | 'time' | 'tech' | 'other';

const RESPONSES: Record<Reason, { title: string; subtitle: string; button: string }> = {
  expensive: {
    title: 'Есть тариф дешевле и\u00a0скидка',
    subtitle: 'Оставьте подписку за\u00a0199\u00a0₽ в\u00a0месяц — первые 3\u00a0месяца со\u00a0скидкой 50%',
    button: 'Перейти на\u00a0тариф дешевле',
  },
  nothing: {
    title: 'Подберём фильмы под ваш вкус',
    subtitle: 'Ответьте на\u00a0пару вопросов — соберём подборку из\u00a0новинок и\u00a0эксклюзивов',
    button: 'Подобрать фильмы',
  },
  time: {
    title: 'Поставьте подписку на\u00a0паузу',
    subtitle: 'Заморозим её на\u00a0срок до\u00a03\u00a0месяцев, списаний не\u00a0будет',
    button: 'Приостановить подписку',
  },
  tech: {
    title: 'Поможем всё наладить',
    subtitle: 'Служба поддержки ответит в\u00a0чате за\u00a0несколько минут',
    button: 'Написать в\u00a0поддержку',
  },
  other: {
    title: 'Месяц Иви в\u00a0подарок',
    subtitle: 'Оставайтесь — следующий месяц подписки бесплатно',
    button: 'Получить месяц бесплатно',
  },
};

export default function CancelReasonScreen() {
  const [reason, setReason] = useState<Reason | null>(null);
  const step = reason ? 'Шаг 6 из\u00a010' : 'Шаг 5 из\u00a010';
  const response = reason ? RESPONSES[reason] : null;
  const mark = <SymbolIcon name="selected" size={20} />;

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          showTitle
          size="small"
          title={step}
          onBackClick={() => window.history.back()}
        />
      </Sticky>

      <CellGroup title="Почему вы решили уйти?" appearance="plate" spacingTop={4} spacingBottom={6}>
        <Cell size="medium" style="primary" title="Дорого" actionType="empty"
          trailingView={reason === 'expensive' ? mark : undefined}
          onAction={() => setReason('expensive')} />
        <Cell size="medium" style="primary" title="Нечего смотреть" actionType="empty"
          trailingView={reason === 'nothing' ? mark : undefined}
          onAction={() => setReason('nothing')} />
        <Cell size="medium" style="primary" title="Мало времени" actionType="empty"
          trailingView={reason === 'time' ? mark : undefined}
          onAction={() => setReason('time')} />
        <Cell size="medium" style="primary" title="Технические проблемы" actionType="empty"
          trailingView={reason === 'tech' ? mark : undefined}
          onAction={() => setReason('tech')} />
        <Cell size="medium" style="primary" title="Пользуюсь другим сервисом" actionType="empty"
          trailingView={reason === 'other' ? mark : undefined}
          onAction={() => setReason('other')} />
      </CellGroup>

      {response && (
        <Widget
          title={response.title}
          subtitle={response.subtitle}
          buttonLabel={response.button}
          buttonVariant="primary"
          onAction={() => undefined}
        />
      )}

      <Section spacingTop={6} spacingBottom={6}>
        <Button
          label="Продолжить отмену"
          style="secondaryOverlay"
          size={48}
          fullWidth
          onClick={() => undefined}
        />
      </Section>
    </>
  );
}

export { CancelReasonScreen };
