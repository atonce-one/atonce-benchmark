import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SimpleTile } from '@ds/components/SimpleTile';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Sticky } from '@ds/components/Sticky';
import { Button } from '@ds/components/Button';

const MIN_GENRES = 3;

/**
 * ## Page: Onboarding · Genres
 * Шаг 2 из 4: выбор любимых жанров для рекомендаций, одна кнопка «Продолжить».
 */
function OnboardingGenresScreen() {
  const [selected, setSelected] = useState<string[]>(['Комедии', 'Фантастика']);

  const toggle = (genre: string) =>
    setSelected((prev) => (prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]));
  const status = (genre: string) => (selected.includes(genre) ? 'selected' : 'idle');

  const count = selected.length;
  const ready = count >= MIN_GENRES;
  const counter = ready ? `Выбрано: ${count}` : `Выбрано: ${count} из ${MIN_GENRES}`;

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

      <Section spacingTop={4} spacingBottom={6} gap="Medium">
        <SlidePoints count={4} activeIndex={1} label="Шаг 2 из 4" />
        <h1 className="font-sans font-bold text-title-m text-text-base-primary">Что вам нравится?</h1>
        <p className="font-sans font-regular text-body text-text-base-secondary">
          Выберите хотя бы три жанра — подберём кино под&nbsp;вас
        </p>
      </Section>

      <Section spacingBottom={8} gap="None">
        <div className="flex flex-wrap gap-2">
          <SimpleTile label="Комедии" showIcon iconName="happy_face" status={status('Комедии')} onClick={() => toggle('Комедии')} />
          <SimpleTile label="Драмы" showIcon={false} status={status('Драмы')} onClick={() => toggle('Драмы')} />
          <SimpleTile label="Фантастика" showIcon iconName="meteorite" status={status('Фантастика')} onClick={() => toggle('Фантастика')} />
          <SimpleTile label="Триллеры" showIcon iconName="blinking_eyes" status={status('Триллеры')} onClick={() => toggle('Триллеры')} />
          <SimpleTile label="Мультфильмы" showIcon iconName="balloon" status={status('Мультфильмы')} onClick={() => toggle('Мультфильмы')} />
          <SimpleTile label="Детективы" showIcon iconName="puzzle" status={status('Детективы')} onClick={() => toggle('Детективы')} />
          <SimpleTile label="Мелодрамы" showIcon iconName="cherry" status={status('Мелодрамы')} onClick={() => toggle('Мелодрамы')} />
          <SimpleTile label="Ужасы" showIcon={false} status={status('Ужасы')} onClick={() => toggle('Ужасы')} />
          <SimpleTile label="Фэнтези" showIcon iconName="unicorn" status={status('Фэнтези')} onClick={() => toggle('Фэнтези')} />
          <SimpleTile label="Боевики" showIcon iconName="matchstick" status={status('Боевики')} onClick={() => toggle('Боевики')} />
          <SimpleTile label="Исторические" showIcon iconName="parchment" status={status('Исторические')} onClick={() => toggle('Исторические')} />
          <SimpleTile label="Спорт" showIcon iconName="medal" status={status('Спорт')} onClick={() => toggle('Спорт')} />
          <SimpleTile label="Документальные" showIcon={false} status={status('Документальные')} onClick={() => toggle('Документальные')} />
          <SimpleTile label="Лауреаты премий" showIcon iconName="oscar" status={status('Лауреаты премий')} onClick={() => toggle('Лауреаты премий')} />
        </div>
      </Section>

      <Sticky side="bottom">
        <Section spacingTop={3} spacingBottom={8} gap="None">
          <Button
            label="Продолжить"
            secondaryText={counter}
            style="primary"
            size={56}
            fullWidth
            disabled={!ready}
            state={ready ? 'idle' : 'disabled'}
          />
        </Section>
      </Sticky>
    </>
  );
}

export { OnboardingGenresScreen };
