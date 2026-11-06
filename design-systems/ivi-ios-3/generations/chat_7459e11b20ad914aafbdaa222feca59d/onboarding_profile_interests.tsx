import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SlidePoints } from '@ds/components/SlidePoints';
import { BlockHeader } from '@ds/components/BlockHeader';
import { SimpleTile } from '@ds/components/SimpleTile';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding profile — interests
 * Step 3 of 3 of profile onboarding: the viewer picks favourite genres for recommendations.
 */
export default function OnboardingProfileInterests() {
  const [selected, setSelected] = useState<string[]>(['Комедии', 'Детективы', 'Фантастика', 'Дорамы']);
  const toggle = (genre: string) =>
    setSelected((prev) => (prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]));
  const st = (genre: string): 'idle' | 'selected' => (selected.includes(genre) ? 'selected' : 'idle');

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          onBackClick={() => window.history.back()}
          showExtraButton
          extraButtonText="Пропустить"
        />
      </Sticky>

      <Section spacingTop={2} spacingBottom={6}>
        <SlidePoints count={3} activeIndex={2} label="Шаг 3 из 3" />
      </Section>

      <Section spacingBottom={6}>
        <BlockHeader
          header="Что ты любишь смотреть?"
          subheader="Выбери хотя бы 3 жанра — так рекомендации будут точнее"
          size="page"
        />
      </Section>

      <Section spacingBottom={6}>
        <div className="flex flex-wrap gap-2">
          <SimpleTile label="Комедии" showIcon iconName="happy_face" status={st('Комедии')} onClick={() => toggle('Комедии')} />
          <SimpleTile label="Драмы" showIcon={false} status={st('Драмы')} onClick={() => toggle('Драмы')} />
          <SimpleTile label="Детективы" showIcon iconName="puzzle" status={st('Детективы')} onClick={() => toggle('Детективы')} />
          <SimpleTile label="Аниме" showIcon={false} status={st('Аниме')} onClick={() => toggle('Аниме')} />
          <SimpleTile label="Дорамы" showIcon iconName="cherry" status={st('Дорамы')} onClick={() => toggle('Дорамы')} />
          <SimpleTile label="Ужасы" showIcon iconName="blinking_eyes" status={st('Ужасы')} onClick={() => toggle('Ужасы')} />
          <SimpleTile label="Фантастика" showIcon iconName="meteorite" status={st('Фантастика')} onClick={() => toggle('Фантастика')} />
          <SimpleTile label="Мультфильмы" showIcon iconName="balloon" status={st('Мультфильмы')} onClick={() => toggle('Мультфильмы')} />
          <SimpleTile label="Фэнтези" showIcon iconName="unicorn" status={st('Фэнтези')} onClick={() => toggle('Фэнтези')} />
          <SimpleTile label="Триллеры" showIcon={false} status={st('Триллеры')} onClick={() => toggle('Триллеры')} />
          <SimpleTile label="Мелодрамы" showIcon={false} status={st('Мелодрамы')} onClick={() => toggle('Мелодрамы')} />
          <SimpleTile label="Боевики" showIcon={false} status={st('Боевики')} onClick={() => toggle('Боевики')} />
          <SimpleTile label="Документальные" showIcon iconName="parchment" status={st('Документальные')} onClick={() => toggle('Документальные')} />
          <SimpleTile label="Спорт" showIcon iconName="medal" status={st('Спорт')} onClick={() => toggle('Спорт')} />
          <SimpleTile label="Приключения" showIcon={false} status={st('Приключения')} onClick={() => toggle('Приключения')} />
          <SimpleTile label="Семейные" showIcon={false} status={st('Семейные')} onClick={() => toggle('Семейные')} />
        </div>
      </Section>

      <Sticky side="bottom">
        <Section spacingTop={3} spacingBottom={8}>
          <Button
            style="primary"
            size={56}
            fullWidth
            label={`Готово · выбрано ${selected.length}`}
            disabled={selected.length < 3}
          />
        </Section>
      </Sticky>
    </>
  );
}

export { OnboardingProfileInterests };
