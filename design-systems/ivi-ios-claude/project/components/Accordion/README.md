Section. One full-width question that opens its answer; not a filter row and not a settings cell.
A heading, a chevron and a collapsible answer, stacked on a help or terms page. Do not use it for a settings row (Cell) or for the filter stack (DropdownFilters).
Copy one of these:
- Closed — <Accordion title="Как отменить подписку?" description="Откройте профиль и перейдите в управление подписками." />.
- Opened — <Accordion title="Можно смотреть без интернета?" description="Да — скачайте фильм или серию заранее в разделе «Загрузки». Контент хранится на устройстве 30 дней, после чего его нужно обновить при подключении к сети." defaultOpen />.

## Use

`window.Ivi.Accordion`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Closed
<Accordion title="Как отменить подписку?" description="Откройте профиль и перейдите в управление подписками." />

// Opened
(
            <Accordion
                title="Можно смотреть без интернета?"
                description="Да — скачайте фильм или серию заранее в разделе «Загрузки». Контент хранится на устройстве 30 дней, после чего его нужно обновить при подключении к сети."
                defaultOpen
            />
        )

// Pressed
<Accordion title="Как отменить подписку?" description="Откройте профиль и перейдите в управление подписками." state="pressed" />
```

## Props

```ts
type AccordionProps = {
    title: Text;
    children?: ReactNode;
    description?: Multiline;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    state?: 'idle' | 'pressed';
    className?: Text;
};
```
