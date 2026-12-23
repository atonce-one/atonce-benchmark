Part, not a section. One audiobook or podcast chapter: playback state, a short description and a trailing action; not an episode download row.
Sits in a chapter list. Do not confuse it with EpisodeDownloadList.
Copy one of these:
- Active · locked — <ChapterCard />.
- Playing — <ChapterCard playbackState="play" actionType="play" />.
- Finished · inactive — <ChapterCard playbackState="finished" status="inactive" actionType="download" />.
- Download error — <ChapterCard type="error" />.
- Downloaded — <ChapterCard type="success" />.
- Coming soon badge — <ChapterCard actionType="none" />.
- Tablet — <ChapterCard screenSize=">600" />.
- Disabled — <ChapterCard disabled />.

## Use

`window.Ivi.ChapterCard`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Active · locked
(
            <ChapterCard description="Игорь Соколовский живёт без ограничений: клубы, деньги, чувство полной безнаказанности. Он не задумывается о последствиях и воспринимает всё как игру." />
        )

// Playing
<ChapterCard title="Часть 2. Новая жизнь" playbackState="play" actionType="play" />

// Finished · inactive
<ChapterCard title="Часть 2. Новая жизнь" playbackState="finished" status="inactive" actionType="download" />

// Download error
<ChapterCard type="error" />

// Downloaded
<ChapterCard type="success" />

// Coming soon badge
<ChapterCard title="Скоро" badgeText="21 августа" actionType="none" />

// Tablet
<ChapterCard screenSize=">600" description="Игорь Соколовский живёт без ограничений: клубы, деньги, чувство полной безнаказанности." />

// Disabled
<ChapterCard disabled />
```

## Props

```ts
type ChapterCardType = 'normal' | 'error' | 'success';

type ChapterCardScreenSize = '<600' | '>600';

type ChapterCardProps = {
    title?: Text;
    description?: Multiline;
    duration?: Text;
    type?: ChapterCardType;
    status?: 'active' | 'inactive';
    screenSize?: ChapterCardScreenSize;
    playbackState?: 'idle' | 'play' | 'pause' | 'finished' | 'ad';
    subtitle?: Text;
    disabled?: boolean;
    state?: 'idle' | 'pressed';
    hasDescription?: boolean;
    hasRightSide?: boolean;
    rightSide?: ReactNode;
    actionType?: 'lock' | 'download' | 'play' | 'none';
    badgeText?: Text;
    onClick?: () => void;
    onAction?: () => void;
    className?: Text;
};
```
