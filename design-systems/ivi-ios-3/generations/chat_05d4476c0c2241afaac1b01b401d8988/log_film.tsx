import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TextArea } from '@ds/components/TextArea';
import { SimpleTile } from '@ds/components/SimpleTile';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';
import { GradeIcon } from '@ds/components/GradeIcon';
import { CandidateStarRating } from './components/CandidateStarRating';

/**
 * ## Page: Log film
 * Запись просмотра в кинодневник: дата, пересмотр, оценка 0,5–5, «Нравится», рецензия, теги.
 */
function LogFilmScreen() {
  const [rating, setRating] = useState<number>(3.5);
  const [liked, setLiked] = useState(true);
  const [rewatch, setRewatch] = useState(false);
  const [review, setReview] = useState('');
  const [spoilers, setSpoilers] = useState(false);
  const [tags, setTags] = useState<string[]>(['в кинотеатре', 'с друзьями', 'фантастика']);
  const [tagDraft, setTagDraft] = useState('');

  const today = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });

  const addTag = () => {
    const next = tagDraft.trim().toLowerCase();
    if (next && !tags.includes(next)) setTags([...tags, next]);
    setTagDraft('');
  };

  const removeTag = (tag: string) => setTags(tags.filter((t) => t !== tag));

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
          title="Запись"
          showExtraButton
          extraButtonText="Сохранить"
          onExtraClick={() => undefined}
        />
      </Sticky>

      <Section spacingTop={4} spacingBottom={6}>
        <BroadPosterBlock
          posterImage="/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content"
          title="Дюна: Часть вторая"
          subtitle="2024 · Фантастика"
          duration="2 ч 46 мин"
          showAgeBadge
          age="12+"
          loading="eager"
        />
      </Section>

      <Section spacingBottom={3}>
        <CellGroup spacingBottom={3}>
          <Cell
            size="medium"
            style="primary"
            title="Дата просмотра"
            meta={today}
            actionType="shevron"
          />
          <Cell
            size="medium"
            style="primary"
            title="Пересмотр"
            subtitle="Уже смотрели этот фильм раньше"
            actionType="switcher"
            checked={rewatch}
            onCheckedChange={setRewatch}
          />
        </CellGroup>
      </Section>

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="Оценка" size="section" />
        <div className="flex items-center justify-between gap-3">
          <CandidateStarRating value={rating} mode="input" size={40} showValue onChange={setRating} />
          <Button
            style="tertiary"
            size={48}
            iconMode="onlyIcon"
            rounding="pill"
            icon={<GradeIcon name={liked ? 'heart_solid' : 'heart'} size={20} />}
            ariaLabel="Нравится"
            ariaPressed={liked}
            onClick={() => setLiked(!liked)}
          />
        </div>
      </Section>

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="Рецензия" size="section" />
        <TextArea
          value={review}
          onChange={setReview}
          placeholder="Что запомнилось в фильме?"
          ariaLabel="Рецензия"
        />
        <Cell
          size="medium"
          style="primary"
          title="Содержит спойлеры"
          actionType="switcher"
          checked={spoilers}
          onCheckedChange={setSpoilers}
        />
      </Section>

      <Section gap="Medium" spacingBottom={8}>
        <BlockHeader header="Теги" size="section" />
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <SimpleTile
              key={tag}
              label={tag}
              status="selected"
              ariaLabel={`Убрать тег ${tag}`}
              onClick={() => removeTag(tag)}
            />
          ))}
        </div>
        <Input
          value={tagDraft}
          onChange={setTagDraft}
          placeholder="Добавить тег"
          ariaLabel="Добавить тег"
          inputProps={{
            enterKeyHint: 'done',
            onKeyDown: (e) => {
              if (e.key === 'Enter') addTag();
            },
          }}
        />
      </Section>

      <Sticky side="bottom">
        <Section spacingTop={3} spacingBottom={6} background="Primary">
          <Button style="primary" size={56} fullWidth label="Сохранить запись" onClick={() => undefined} />
        </Section>
      </Sticky>
    </>
  );
}

export { LogFilmScreen };
