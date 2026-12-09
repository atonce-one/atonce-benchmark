Part, not a section. One TV-channel card: a logo plate, the channel name, the current program and a short note; not a poster and not a live still.
Search puts two of these under «Телеканалы и передачи». Do not replace them with a letter tile.
Copy one of these:
- CTC — <ChannelCard logoSrc="/asset-manager/ivi/ios/files/images/screens/channel_ctc.png" name="СТС" program="Миллиардер Бобби" meta="Большие и маленькие, 6+" />.

## Use

`window.Ivi.ChannelCard`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// CTC
(
            <ChannelCard
                logoSrc="/asset-manager/ivi/ios/files/images/screens/channel_ctc.png"
                name="СТС"
                program="Миллиардер Бобби"
                description="Аксельрод попадает под прицел амбициозного прокурора Чака Роудса"
                meta="Большие и маленькие, 6+"
            />
        )
```

## Props

```ts
type ChannelCardProps = {
    logoSrc: ImagePath;
    name: Text;
    program: Text;
    description?: Multiline;
    meta?: Text;
};
```
