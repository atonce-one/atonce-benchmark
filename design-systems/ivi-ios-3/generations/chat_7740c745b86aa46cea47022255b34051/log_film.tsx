import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TextArea } from '@ds/components/TextArea';
import { Input } from '@ds/components/Input';
import { SimpleTile } from '@ds/components/SimpleTile';
import { Button } from '@ds/components/Button';
import { SymbolIcon } from '@ds/components/SymbolIcon';

const RATING_WORDS: Record<number, string> = {
  0: 'Нажмите на\u00a0звезду, чтобы оценить',
  0.5: 'Ужасно',
  1: 'Очень плохо',
  1.5: 'Плохо',
  2: 'Слабо',
  2.5: 'Так себе',
  3: 'Неплохо',
  3.5: 'Хорошо',
  4: 'Очень хорошо',
  4.5: 'Отлично',
  5: 'Шедевр',
};

const HEART_ICON = {
  solid: '/api/v0/assets/by-global-id/gid_asset_73382d07de8e45179a89d7baf679f80b/content',
  empty: '/api/v0/assets/by-global-id/gid_asset_2739091b248649648cca466f4de07beb/content',
};

const STAR_PATH =
  'M12 2.6l2.83 5.73a.6.6 0 0 0 .45.33l6.33.92a.6.6 0 0 1 .33 1.02l-4.58 4.46a.6.6 0 0 0-.17.53l1.08 6.3a.6.6 0 0 1-.87.63L12.06 19.55a.6.6 0 0 0-.56 0l-5.66 2.97a.6.6 0 0 1-.87-.63l1.08-6.3a.6.6 0 0 0-.17-.53L1.3 10.6a.6.6 0 0 1 .33-1.02l6.33-.92a.6.6 0 0 0 .45-.33L11.24 2.6a.42.42 0 0 1 .76 0z';

const STAR_SIZE = 34;

const StarShape = ({ filled }: { filled: boolean }) => (
  <svg
    width={STAR_SIZE}
    height={STAR_SIZE}
    viewBox="0 0 24 24"
    aria-hidden="true"
    style={{ display: 'block', flexShrink: 0 }}
  >
    <path
      d={STAR_PATH}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.4}
      strokeLinejoin="round"
    />
  </svg>
);

const Star = ({ fill }: { fill: 0 | 0.5 | 1 }) => (
  <span className="relative block" style={{ width: STAR_SIZE, height: STAR_SIZE }}>
    <span className="absolute inset-0 text-text-base-tertiary">
      <StarShape filled={false} />
    </span>
    {fill > 0 && (
      <span
        className="absolute inset-y-0 left-0 overflow-hidden text-text-base-primary"
        style={{ width: fill === 1 ? '100%' : '50%' }}
      >
        <StarShape filled />
      </span>
    )}
  </span>
);

const PLACES = ['В кинотеатре', 'Дома', 'На фестивале', 'В дороге'];
const REVIEW_LIMIT = 1000;

const formatRating = (v: number) => v.toFixed(1).replace('.', ',');

/**
 * ## Page: Log film
 * Record a viewing: film summary, half-star rating with like heart and a verbal grade,
 * viewing details (date, place, rewatch, spoilers), a review with counter and tags.
 * Settings-style rows, chrome pinned with Sticky.
 */
function LogFilmScreen() {
  const [rating, setRating] = useState<number>(4.5);
  const [liked, setLiked] = useState<boolean>(true);
  const [place, setPlace] = useState<string>('В кинотеатре');
  const [rewatch, setRewatch] = useState<boolean>(false);
  const [spoilers, setSpoilers] = useState<boolean>(false);
  const [review, setReview] = useState<string>('');
  const [tagDraft, setTagDraft] = useState<string>('');
  const [tags, setTags] = useState<string[]>(['кино', 'нуар', 'с друзьями', 'фестиваль']);
  const [selected, setSelected] = useState<string[]>(['кино', 'с друзьями']);

  const toggleTag = (tag: string) =>
    setSelected((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));

  const addTag = () => {
    const next = tagDraft.trim().toLowerCase();
    if (!next) return;
    if (!tags.includes(next)) setTags((prev) => [...prev, next]);
    if (!selected.includes(next)) setSelected((prev) => [...prev, next]);
    setTagDraft('');
  };

  const rate = (v: number) => setRating((prev) => (prev === v ? 0 : v));

  const reviewCaption = spoilers
    ? `Рецензия будет скрыта под предупреждением о\u00a0спойлерах · ${review.length}/${REVIEW_LIMIT}`
    : `${review.length}/${REVIEW_LIMIT}`;

  const ratingWord = RATING_WORDS[rating] ?? '';

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton={false}
          showCloseButton
          closeButtonPosition="left"
          onCloseClick={() => window.history.back()}
          showTitle
          title="Отметить просмотр"
          showExtraButton={false}
        />
      </Sticky>

      <Section spacingTop={2} spacingBottom={6}>
        <BroadPosterBlock
          posterImage="/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content"
          title="Бедные-несчастные"
          subtitle="2023 · Йоргос Лантимос"
          duration={'2\u00a0ч 21\u00a0мин'}
          showDownload={false}
          showAgeBadge={false}
        />
      </Section>

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="Ваша оценка" size="section" />
        <div className="flex items-center justify-between gap-3 rounded-lg bg-surface-base-plate px-4 py-3">
          <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Ваша оценка">
            {[1, 2, 3, 4, 5].map((i) => {
              const fill: 0 | 0.5 | 1 = rating >= i ? 1 : rating >= i - 0.5 ? 0.5 : 0;
              return (
                <span key={i} className="relative flex">
                  <Star fill={fill} />
                  <button
                    type="button"
                    className="absolute inset-y-0 left-0 w-1/2"
                    aria-label={`Оценка ${formatRating(i - 0.5)}`}
                    onClick={() => rate(i - 0.5)}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 w-1/2"
                    aria-label={`Оценка ${formatRating(i)}`}
                    onClick={() => rate(i)}
                  />
                </span>
              );
            })}
          </div>
          <div className="flex items-center gap-3">
            {rating > 0 && (
              <span className="text-subtitle font-bold text-text-base-primary">{formatRating(rating)}</span>
            )}
            <button
              type="button"
              className="flex"
              aria-pressed={liked}
              aria-label={liked ? 'Убрать из\u00a0любимых' : 'Добавить в\u00a0любимые'}
              onClick={() => setLiked(!liked)}
            >
              <img src={liked ? HEART_ICON.solid : HEART_ICON.empty} alt="" width={32} height={32} />
            </button>
          </div>
        </div>
        <p className="text-callout text-text-base-secondary">
          {liked && rating > 0 ? `${ratingWord} · в\u00a0любимых` : ratingWord}
        </p>
      </Section>

      <Section gap="Medium" spacingBottom={2}>
        <BlockHeader header="Просмотр" size="section" />
      </Section>
      <div className="px-4">
        <CellGroup spacingBottom={6} gap="Joined">
          <Cell size="regular" style="primary" title="Дата просмотра" subtitle="14 марта 2026" actionType="shevron" />
          <Cell size="medium" style="primary" title="Пересмотр" actionType="switcher"
            checked={rewatch} onCheckedChange={setRewatch} />
          <Cell size="medium" style="primary" title="Есть спойлеры" actionType="switcher"
            checked={spoilers} onCheckedChange={setSpoilers} />
        </CellGroup>
      </div>

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="Где смотрели" size="section" />
        <div className="flex flex-wrap gap-2">
          {PLACES.map((p) => (
            <SimpleTile
              key={p}
              label={p}
              status={place === p ? 'selected' : 'idle'}
              onClick={() => setPlace(p)}
              ariaLabel={p}
            />
          ))}
        </div>
      </Section>

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="Рецензия" size="section" />
        <TextArea
          value={review}
          onChange={(v: string) => setReview(v.slice(0, REVIEW_LIMIT))}
          placeholder="Что зацепило, а что нет?"
          ariaLabel="Рецензия"
          hasCaption
          caption={reviewCaption}
        />
      </Section>

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header={selected.length ? `Теги · ${selected.length}` : 'Теги'} size="section" />
        <Input
          value={tagDraft}
          onChange={setTagDraft}
          placeholder="Добавить тег"
          ariaLabel="Добавить тег"
          hasRightSide
          rightSideType="button"
          rightSide={<SymbolIcon name="add" size={20} />}
          rightAriaLabel="Добавить тег"
          onRightClick={addTag}
          inputProps={{ onKeyDown: (e) => { if (e.key === 'Enter') addTag(); } }}
        />
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <SimpleTile
              key={tag}
              label={tag}
              status={selected.includes(tag) ? 'selected' : 'idle'}
              onClick={() => toggleTag(tag)}
              ariaLabel={selected.includes(tag) ? `Убрать тег ${tag}` : `Добавить тег ${tag}`}
            />
          ))}
        </div>
      </Section>

      <Sticky side="bottom">
        <Section spacingTop={3} spacingBottom={6} background="Primary">
          <Button label={rewatch ? 'Сохранить пересмотр' : 'Сохранить в\u00a0дневник'} style="primary" size={56} fullWidth />
        </Section>
      </Sticky>
    </>
  );
}

export { LogFilmScreen };
