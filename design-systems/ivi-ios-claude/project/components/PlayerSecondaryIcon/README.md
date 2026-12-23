Part, not a section. A secondary player glyph: settings, subtitles, volume, cast or screen mode; not play or pause.
Use it for the controls around playback. Do not choose it when the screen needs play or pause.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Settings · 20 — <PlayerSecondaryIcon name="settings" size={20} />.
- Default size · 16 — <PlayerSecondaryIcon name="volume_max" />.
- Asset override · subtitles 12 — <PlayerSecondaryIcon name="subtitles_12" size={12} />.

## Use

`window.Ivi.PlayerSecondaryIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Settings · 20
<PlayerSecondaryIcon name="settings" size={20} />

// Subtitles · 20
<PlayerSecondaryIcon name="subtitles" size={20} />

// Default size · 16
<PlayerSecondaryIcon name="volume_max" />

// Asset override · subtitles 12
<PlayerSecondaryIcon name="subtitles_12" size={12} />
```

## Props

```ts
type PlayerSecondaryName = "airplay" | "airplay_off" | "airplay_on_base" | "chromecast_off" | "chromecast_on" | "fullscreen" | "fullscreen_collapse" | "fullscreen_expand" | "googlecast" | "googlecast_on_base" | "horizontal_orientation_off" | "horizontal_orientation_on" | "locked" | "more_left" | "more_up" | "no_audio" | "no_subtitles" | "picture_in_picture" | "problem" | "series" | "settings" | "speed" | "subtitles" | "subtitles_solid" | "subtitles_12" | "subtitles_16_thin" | "unlocked" | "volume_off" | "volume_min" | "volume_mid" | "volume_mid_16_thin" | "volume_max" | "wide_screen_on" | "wide_screen_off" | "zoom_out_v" | "zoom_out_h" | "zoom_in_v" | "zoom_in_h";

type PlayerSecondaryIconSize = 12 | 16 | 20 | 32;

type PlayerSecondaryIconProps = {
    name: PlayerSecondaryName;
    size?: PlayerSecondaryIconSize;
    className?: Text;
};
```
