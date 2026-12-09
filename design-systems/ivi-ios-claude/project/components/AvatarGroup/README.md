Part, not a section. A short overlap of round avatars for a family or group, with empty places and an optional add; not a cast row.
A short stack of overlapping circles for a family block. Do not use it in place of an Actors row.
Copy one of these:
- Empty places — <AvatarGroup emptySlots={3} showAdd />.
- Empty places · 32 — <AvatarGroup size={32} emptySlots={3} showAdd />.
- Members — <AvatarGroup items={[ {id: 'a', letter: 'А', title: 'Анна'}, {id: 'd', letter: 'Д', title: 'Денис'}, ]} showAdd />.
- Overflow counter — <AvatarGroup items={[ {id: '1', letter: 'А'}, {id: '2', letter: 'Б'}, {id: '3', letter: 'В'}, {id: '4', letter: 'Г'}, {id: '5', letter: 'Д'}, {id: '6', letter: 'Е'}, {id: '7', letter: 'Ж'}, ]} />.
- Add disabled — <AvatarGroup emptySlots={3} showAdd enabled={false} />.

## Use

`window.Ivi.AvatarGroup`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Empty places
<AvatarGroup emptySlots={3} showAdd />

// Empty places · 32
<AvatarGroup size={32} emptySlots={3} showAdd />

// Members
(
            <AvatarGroup
                items={[
                    { id: 'a', letter: 'А', title: 'Анна' },
                    { id: 'd', letter: 'Д', title: 'Денис' },
                ]}
                showAdd
            />
        )

// Overflow counter
(
            <AvatarGroup
                items={[
                    { id: '1', letter: 'А' },
                    { id: '2', letter: 'Б' },
                    { id: '3', letter: 'В' },
                    { id: '4', letter: 'Г' },
                    { id: '5', letter: 'Д' },
                    { id: '6', letter: 'Е' },
                    { id: '7', letter: 'Ж' },
                ]}
            />
        )

// Add disabled
<AvatarGroup emptySlots={3} showAdd enabled={false} />
```

## Props

```ts
type AvatarGroupItem = {
    id: Text;
    imageSrc?: ImagePath;
    letter?: Text;
    title?: Text;
};

type AvatarGroupSize = 24 | 32;

type AvatarGroupSurface = 'auto' | 'page' | 'plate';

type AvatarGroupProps = {
    items?: AvatarGroupItem[];
    emptySlots?: Range<0, 8>;
    maxVisible?: Range<1, 8>;
    size?: AvatarGroupSize;
    surface?: AvatarGroupSurface;
    showAdd?: boolean;
    enabled?: boolean;
    onAdd?: () => void;
    ariaLabel?: Text;
    className?: Text;
};
```
