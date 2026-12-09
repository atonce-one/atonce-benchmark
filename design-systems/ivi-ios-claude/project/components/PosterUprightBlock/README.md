Part, not a section. One circular person card: a round photo above a two-line name and a role; not the cast tile and not the quantity card.
Do not confuse it with Actors (a credit in a cast row) or with FixedSlimPosterBlock (a quantity, not a role).
Copy one of these:
- With photo — <PosterUprightBlock firstName="Эдвард" lastName="Нортон" role="Актёр" photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
- Placeholder — <PosterUprightBlock photo={false} />.
- Collection role — <PosterUprightBlock firstName="Брэд" lastName="Питт" role="Коллекция" status="collection" photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
- App platform — <PosterUprightBlock firstName="Брэд" lastName="Питт" role="Актёр" platform="app" photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.

## Use

`window.Ivi.PosterUprightBlock`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// With photo
(
            <PosterUprightBlock
                firstName="Эдвард"
                lastName="Нортон"
                role="Актёр"
                photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png"
            />
        )

// Placeholder
<PosterUprightBlock firstName="Без" lastName="Фото" role="Режиссёр" photo={false} />

// Collection role
(
            <PosterUprightBlock
                firstName="Брэд"
                lastName="Питт"
                role="Коллекция"
                status="collection"
                photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png"
            />
        )

// App platform
(
            <PosterUprightBlock
                firstName="Брэд"
                lastName="Питт"
                role="Актёр"
                platform="app"
                photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png"
            />
        )
```

## Props

```ts
type PosterUprightBlockStatus = 'default' | 'collection';

type PosterUprightBlockPlatform = 'web' | 'app';

type PosterUprightBlockProps = {
    loading?: 'eager' | 'lazy';
    firstName?: Text;
    lastName?: Text;
    role?: Text;
    photoUrl?: ImagePath;
    status?: PosterUprightBlockStatus;
    photo?: boolean;
    platform?: PosterUprightBlockPlatform;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};
```
