Section. A centred icon and one sentence for a screen that has nothing to list; not a poster shelf and not an error field.
Notifications uses it between the title and the tab bar. Do not fill the empty area with extra rows.
Copy one of these:
- Bell — <EmptyState caption="Здесь появляются только важные сообщения" />.

## Use

`window.Ivi.EmptyState`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Bell
<EmptyState caption="Здесь появляются только важные сообщения" />

// Search
<EmptyState icon="search" caption="Ничего не нашлось" />
```

## Props

```ts
type EmptyStateProps = {
    icon?: ComponentProps<typeof DefaultIcon>['name'];
    caption: Text;
};
```
