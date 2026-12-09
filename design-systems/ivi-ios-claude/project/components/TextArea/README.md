Part, not a section. A multiline field that grows, then scrolls, with a round send button; not a single-line field.
It grows, then scrolls, and submits with the round button. Do not confuse it with the single-line Input.
Copy one of these:
- Empty — <TextArea />.
- Filled · floating label — <TextArea placeholder="Ваш отзыв" defaultValue="Отличные актёры, интересная история и красивый финал." caption="Не раскрывайте сюжетные повороты" />.
- Disabled — <TextArea state="disabled" />.
- Read only — <TextArea placeholder="Ваш отзыв" defaultValue="Мне понравилось!" readOnly caption="Только чтение" />.

## Use

`window.Ivi.TextArea`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Empty
<TextArea placeholder="Ваш отзыв" caption="Расскажите о впечатлениях" />

// One line
<TextArea placeholder="Ваш отзыв" defaultValue="Мне понравилось!" />

// Filled · floating label
<TextArea placeholder="Ваш отзыв" defaultValue="Отличные актёры, интересная история и красивый финал." caption="Не раскрывайте сюжетные повороты" />

// Disabled
<TextArea state="disabled" placeholder="Напишите сообщение" caption="Отзывы временно недоступны" />

// Read only
<TextArea placeholder="Ваш отзыв" defaultValue="Мне понравилось!" readOnly caption="Только чтение" />
```

## Props

```ts
type TextAreaProps = {
    value?: Multiline;
    defaultValue?: Multiline;
    onChange?: (value: string) => void;
    placeholder?: Text;
    state?: 'inactive' | 'active' | 'disabled';
    caption?: Multiline;
    hasCaption?: boolean;
    onSubmit?: (value: string) => void;
    disabled?: boolean;
    readOnly?: boolean;
    submitAriaLabel?: Text;
    ariaLabel?: Text;
    className?: Text;
    textareaProps?: Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'defaultValue' | 'onChange' | 'placeholder' | 'disabled' | 'readOnly' | 'className' | 'style' | 'children' | 'rows'>;
};
```
