Part, not a section. A primary playback glyph: play, pause, seek or track skip; not a secondary control and not a keyboard key.
Sits on a poster or in the player. Do not confuse it with PlayerSecondaryIcon or with KeyIcon.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Play · 32 — <PlayerIcon name="play" size={32} />.
- Default size · 16 — <PlayerIcon name="play" />.
- Forward · 56 — <PlayerIcon name="forward" size={56} />.

## Use

`window.Ivi.PlayerIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Play · 32
<PlayerIcon name="play" size={32} />

// Pause · 32
<PlayerIcon name="pause" size={32} />

// Default size · 16
<PlayerIcon name="play" />

// Forward · 56
<PlayerIcon name="forward" size={56} />
```

## Props

```ts
type PlayerControlName = "play" | "play_outline" | "pause" | "previous" | "backward" | "forward" | "next";

type PlayerIconSize = 12 | 16 | 20 | 32 | 40 | 56 | 72;

type PlayerIconProps = {
    name: PlayerControlName;
    size?: PlayerIconSize;
    className?: Text;
};
```
