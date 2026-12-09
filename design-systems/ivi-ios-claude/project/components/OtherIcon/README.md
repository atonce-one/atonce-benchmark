Part, not a section. A miscellaneous illustration or mark (seasonal, profile, sport, partner); not a general interface icon and not a payment glyph.
A rare picture or a third-party mark with no family of its own. Do not use it for search, home, settings or a payment icon.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Crown · 16 — <OtherIcon name="crown" />.
- Location · 20 — <OtherIcon name="location" size={20} />.
- Artwork · popcorn — <OtherIcon name="popcorn" size={32} />.
- Tinted · brand — <OtherIcon name="snowflake" size={12} color="currentColor" className="text-text-brand-primary" />.

## Use

`window.Ivi.OtherIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Crown · 16
<OtherIcon name="crown" />

// Location · 20
<OtherIcon name="location" size={20} />

// Artwork · popcorn
<OtherIcon name="popcorn" size={32} />

// Partner · МегаФон
<OtherIcon name="sim_megafon" size={32} />

// Tinted · brand
<OtherIcon name="snowflake" size={12} color="currentColor" className="text-text-brand-primary" />
```

## Props

```ts
type OtherIconName = "sim_megafon" | "popcorn" | "snowflake" | "avatar_picture" | "book" | "call" | "camera" | "cartoons" | "chat_support" | "christmas_tree" | "christmas_tree_decoration" | "connect" | "crown" | "crown_solid" | "date" | "disable_content" | "disconnect" | "flash_solid" | "gender" | "genres" | "idea" | "ivi_world" | "lightning" | "link" | "location" | "message" | "person_female" | "person_male" | "reposition_ivi" | "reposition_ivi_world" | "snowman" | "sport_combat" | "sport_fitness" | "sport_football" | "tshirt" | "winter_kid" | "year_birth";

type OtherIconSize = 8 | 12 | 16 | 20 | 24 | 32 | 40 | 56 | 64 | 72;

type OtherIconProps = {
    color?: Color;
    name: OtherIconName;
    size?: OtherIconSize;
    className?: Text;
};
```
