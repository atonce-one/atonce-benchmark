import { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';
import { GradeIcon } from '@ds/components/GradeIcon';
import { Cell } from '@ds/components/Cell';
import { TextArea } from '@ds/components/TextArea';
import { SimpleTile } from '@ds/components/SimpleTile';
import { CandidateStarRating } from './components/CandidateStarRating';

/**
 * ## Page: Log a Film
 * Modal-like diary form: date watched, half-star rating, like, rewatch,
 * review with a spoiler flag and tags. Close and Save live in the sticky top Navbar.
 */
function LogFilmScreen() {
  const [watchedOn, setWatchedOn] = useState('Watched on 14 Mar 2026');
  const [rating, setRating] = useState(3.5);
  const [liked, setLiked] = useState(false);
  const [rewatch, setRewatch] = useState(false);
  const [review, setReview] = useState('');
  const [spoilers, setSpoilers] = useState(false);
  const [tagQuery, setTagQuery] = useState('');
  const [tags, setTags] = useState<string[]>(['cinema', 'with friends']);

  const toggleTag = (tag: string) =>
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));

  const tagList = ['cinema', 'with friends', 'first watch', '35mm', 'festival'];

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
          title="Log"
          showExtraButton
          extraButtonText="Save"
        />
      </Sticky>

      <Section spacingTop={2} spacingBottom={6}>
        <BroadPosterBlock
          posterImage="/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content"
          title="Poor Things"
          subtitle="2023 · Yorgos Lanthimos"
          duration="2 h 21 min"
          showDownload={false}
          showAgeBadge={false}
          loading="eager"
        />
      </Section>

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="Date watched" size="section" />
        <Input
          floatingLabel
          placeholder="Date watched"
          value={watchedOn}
          onChange={setWatchedOn}
          ariaLabel="Date watched"
        />
      </Section>

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="Rating" size="section" />
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <CandidateStarRating
            value={rating}
            mode="input"
            size={32}
            showValue
            onChange={setRating}
            ariaLabel="Your rating"
          />
          <Button
            style="tertiary"
            size={48}
            rounding="pill"
            iconMode="onlyIcon"
            icon={<GradeIcon name={liked ? 'heart_solid' : 'heart'} size={20} />}
            ariaLabel={liked ? 'Unlike' : 'Like'}
            ariaPressed={liked}
            onClick={() => setLiked(!liked)}
          />
        </div>
      </Section>

      <Section spacingBottom={6}>
        <Cell
          size="medium"
          style="primary"
          title="Rewatch"
          subtitle="I've seen this film before"
          actionType="switcher"
          checked={rewatch}
          onCheckedChange={setRewatch}
        />
      </Section>

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="Review" size="section" />
        <TextArea
          placeholder="Add a review…"
          value={review}
          onChange={setReview}
          ariaLabel="Review"
        />
        <Section sidePadding="None" spacingBottom={0}>
          <Cell
            size="medium"
            style="primary"
            title="Contains spoilers"
            subtitle="Hide the review behind a warning"
            actionType="switcher"
            checked={spoilers}
            onCheckedChange={setSpoilers}
          />
        </Section>
      </Section>

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="Tags" size="section" />
        <Input
          placeholder="Add a tag"
          value={tagQuery}
          onChange={setTagQuery}
          ariaLabel="Add a tag"
        />
        <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {tagList.map((tag) => (
            <div key={tag} style={{ flex: '0 0 auto' }}>
              <SimpleTile
                label={tag}
                status={tags.includes(tag) ? 'selected' : 'idle'}
                onClick={() => toggleTag(tag)}
              />
            </div>
          ))}
        </div>
      </Section>

      <Sticky side="bottom">
        <Section spacingTop={3} spacingBottom={6} background="Primary">
          <Button style="primary" size={56} fullWidth label="Save" />
        </Section>
      </Sticky>
    </>
  );
}

export { LogFilmScreen };
