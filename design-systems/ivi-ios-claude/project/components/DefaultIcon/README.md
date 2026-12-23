Part, not a section. A general interface glyph (search, home, download, settings, account); not an arrow, a genre, or a player control.
Use it in the tab bar, a button or a cell. Icon is the same family. Do not pick an arrow, a genre or a player control instead.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Search · 20 — <DefaultIcon name="search" size={20} />.
- Default size · 16 — <DefaultIcon name="download" />.
- Large · 56 — <DefaultIcon name="person" size={56} />.
- Close circle · light — <DefaultIcon name="close_circle" size={12} bg="light" />.
- Tinted · tertiary — <DefaultIcon name="similar" size={32} color="currentColor" className="text-icon-base-tertiary" />.

## Use

`window.Ivi.DefaultIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Search · 20
<DefaultIcon name="search" size={20} />

// Home · 20
<DefaultIcon name="home" size={20} />

// Default size · 16
<DefaultIcon name="download" />

// Large · 56
<DefaultIcon name="person" size={56} />

// Close circle · light
<DefaultIcon name="close_circle" size={12} bg="light" />

// Tinted · tertiary
<DefaultIcon name="similar" size={32} color="currentColor" className="text-icon-base-tertiary" />
```

## Props

```ts
type DefaultIconName = "audio" | "about" | "attach" | "avatar" | "back_stb" | "burger" | "catalog" | "catalog_add" | "certificate" | "clock" | "close_circle" | "collection" | "content_actions" | "copy" | "delete" | "developer" | "download" | "edit" | "edit_avatar" | "email" | "epg" | "exit" | "external_link" | "favorite" | "favorite_remove" | "filter" | "fragment" | "help" | "hide" | "home" | "list" | "lock" | "marathon" | "marathon_off" | "menu" | "more" | "multiseries" | "on_air" | "person" | "pull" | "pull_solid" | "referral" | "refresh" | "search" | "search_catalog" | "see_all" | "serials" | "settings" | "share" | "show" | "signin" | "similar" | "sort" | "support" | "tech_questions" | "tv_channels" | "user_add" | "user_adult" | "user_kid" | "voice_search" | "voice_search_solid" | "wreath_left" | "wreath_right";

type DefaultIconSize = 8 | 12 | 16 | 20 | 32 | 40 | 56 | 64 | 72;

type CloseCircleBg = "light" | "dark";

type DefaultIconProps = {
    color?: Color;
    name: DefaultIconName;
    size?: DefaultIconSize;
    bg?: CloseCircleBg;
    className?: Text;
};
```
