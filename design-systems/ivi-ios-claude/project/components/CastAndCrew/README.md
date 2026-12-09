Section. Full-width cast shelf: a heading over a sideways scroll of Actors cards; not the one-person hero and not a single card.
The cast-and-crew shelf on a title page. Do not replace it with ActorHeader or with one Actors card.
Copy one of these:
- Default — <CastAndCrew />.
- Detail — <CastAndCrew layout="detail" />.
- Without heading — <CastAndCrew header="" />.

## Use

`window.Ivi.CastAndCrew`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Default
<CastAndCrew />

// Detail
<CastAndCrew layout="detail" />

// Russian cast
(
            <CastAndCrew
                header="Актёры и создатели"
                people={[
                    { name: 'Илья', surname: 'Ермолов', quantity: 'Режиссёр', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
                    { name: 'Ирина', surname: 'Старшенбаум', quantity: 'Актриса', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
                    { name: 'Сергей', surname: 'Гилёв', quantity: 'Актёр', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
                    { name: 'Павел', surname: 'Прилучный', quantity: 'Актёр', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
                ]}
            />
        )

// Without heading
<CastAndCrew header="" />
```

## Props

```ts
type Person = {
    name: Text;
    surname: Text;
    quantity: Text;
    photoUrl: ImagePath;
};

type CastAndCrewLayout = 'default' | 'detail';

type CastAndCrewProps = {
    layout?: CastAndCrewLayout;
    header?: Text;
    people?: Person[];
};
```
