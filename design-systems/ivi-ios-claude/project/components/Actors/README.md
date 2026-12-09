Part, not a section. One ~72px card: a round photo above the name, surname and a credit; the tile inside a cast row, not the page hero.
Place it in the horizontal row inside CastAndCrew. Several cards in a preview are one part repeated, not a section of their own.
Copy one of these:
- With photo — <Actors name="Том" surname="Хэнкс" quantity="42 фильма" photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
- Placeholder — <Actors name="Без" surname="фото" quantity="5 ролей" photo={false} />.

## Use

`window.Ivi.Actors`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// With photo
(
            <Actors
                name="Том"
                surname="Хэнкс"
                quantity="42 фильма"
                photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png"
            />
        )

// Placeholder
<Actors name="Без" surname="фото" quantity="5 ролей" photo={false} />

// Long name truncated
<Actors name="Очень длинное" surname="Фамилия-Двойная" quantity="120 фильмов" photo={false} />
```

## Props

```ts
type ActorsProps = {
    loading?: 'eager' | 'lazy';
    name: Text;
    surname: Text;
    quantity: Text;
    photo?: boolean;
    photoUrl?: ImagePath;
};
```
