Part, not a section. One compact person card: a round photo above the name, surname and a quantity; not the cast tile and not the upright role card.
The extra line is a quantity, not a role. Do not confuse it with Actors (a credit, about 72px, inside a cast row) or with PosterUprightBlock (a role under the name).
Sizes: regular, compact. Older codename still works: alra = regular.
Copy one of these:
- With photo — <FixedSlimPosterBlock name="Эдвард" surname="Нортон" quantity="12 фильмов" photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
- Compact — <FixedSlimPosterBlock name="Эдвард" surname="Нортон" quantity="12 фильмов" size="compact" photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
- Placeholder — <FixedSlimPosterBlock photo={false} />.
- Placeholder · compact — <FixedSlimPosterBlock photo={false} size="compact" />.
- App platform — <FixedSlimPosterBlock name="Брэд" surname="Питт" quantity="5 фильмов" platform="app" photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.

## Use

`window.Ivi.FixedSlimPosterBlock`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// With photo
(
            <FixedSlimPosterBlock
                name="Эдвард"
                surname="Нортон"
                quantity="12 фильмов"
                photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png"
            />
        )

// Compact
(
            <FixedSlimPosterBlock
                name="Эдвард"
                surname="Нортон"
                quantity="12 фильмов"
                size="compact"
                photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png"
            />
        )

// Placeholder
<FixedSlimPosterBlock name="Без" surname="Фото" quantity="0 фильмов" photo={false} />

// Placeholder · compact
<FixedSlimPosterBlock name="Без" surname="Фото" quantity="0 фильмов" photo={false} size="compact" />

// App platform
(
            <FixedSlimPosterBlock
                name="Брэд"
                surname="Питт"
                quantity="5 фильмов"
                platform="app"
                photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png"
            />
        )
```

## Props

```ts
type FixedSlimPosterBlockSizeCodename = 'alra' | 'compact';

type FixedSlimPosterBlockPlatform = 'web' | 'app';

type FixedSlimPosterBlockProps = {
    loading?: 'eager' | 'lazy';
    name?: Text;
    surname?: Text;
    quantity?: Text;
    photoUrl?: ImagePath;
    photo?: boolean;
    size?: FixedSlimPosterBlockSize;
    platform?: FixedSlimPosterBlockPlatform;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};

type FixedSlimPosterBlockSizeName = keyof typeof FIXED_SLIM_POSTER_BLOCK_SIZE_CODENAME;

type FixedSlimPosterBlockSize = FixedSlimPosterBlockSizeName | FixedSlimPosterBlockSizeCodename;
```
