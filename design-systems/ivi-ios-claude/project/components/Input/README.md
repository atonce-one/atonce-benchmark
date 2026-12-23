Part, not a section. A single-line text field with a floating label and an optional icon or button inside; not a multiline note and not a search screen.
Use it in a form or inside search. Do not confuse it with TextArea or with the whole SearchPanel.
Copy one of these:
- Search · empty — <Input rounding="pill" floatingLabel={false} type="search" />.
- Search · loading — <Input rounding="pill" floatingLabel={false} type="search" placeholder="Ищем" defaultValue="Детектив" rightSideType="loader" />.
- Filled with caption — <Input placeholder="Ваше имя" defaultValue="Анна" caption="Как к вам обращаться" />.
- Password — <Input type="password" defaultValue="qwerty123" hasLeftSide />.
- Error — <Input type="email" reaction="error" defaultValue="example@" />.
- Submit button — <Input defaultValue="IVI2026" rightSideType="button" />.
- Disabled — <Input rounding="pill" floatingLabel={false} type="search" disabled />.

## Use

`window.Ivi.Input`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Search · empty
<Input rounding="pill" floatingLabel={false} type="search" placeholder="Пиши, как хочешь" />

// Search · loading
<Input rounding="pill" floatingLabel={false} type="search" placeholder="Ищем" defaultValue="Детектив" rightSideType="loader" />

// Filled with caption
<Input placeholder="Ваше имя" defaultValue="Анна" caption="Как к вам обращаться" />

// Password
<Input placeholder="Пароль" type="password" defaultValue="qwerty123" hasLeftSide caption="Не меньше 8 символов" />

// Error
<Input placeholder="Электронная почта" type="email" reaction="error" defaultValue="example@" caption="Проверьте адрес электронной почты" />

// Submit button
<Input placeholder="Промокод" defaultValue="IVI2026" rightSideType="button" />

// Disabled
<Input rounding="pill" floatingLabel={false} type="search" placeholder="Поиск недоступен" disabled />
```

## Props

```ts
type InputTrailingType = 'icon' | 'button' | 'loader' | 'password';

type InputProps = {
    rounding?: 'base' | 'pill';
    floatingLabel?: boolean;
    value?: Text;
    defaultValue?: Text;
    onChange?: (value: string) => void;
    placeholder?: Text;
    status?: 'active' | 'inactive';
    reaction?: 'normal' | 'error';
    caption?: Text;
    hasCaption?: boolean;
    type?: HTMLInputTypeAttribute;
    leftSide?: ReactNode;
    rightSide?: ReactNode;
    leftSideType?: 'icon' | 'button';
    rightSideType?: InputTrailingType;
    hasLeftSide?: boolean;
    hasRightSide?: boolean;
    onLeftClick?: () => void;
    onRightClick?: () => void;
    leftAriaLabel?: Text;
    rightAriaLabel?: Text;
    hidePassword?: boolean;
    defaultHidePassword?: boolean;
    onHidePasswordChange?: (hidden: boolean) => void;
    disabled?: boolean;
    readOnly?: boolean;
    ariaLabel?: Text;
    className?: Text;
    inputProps?: Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'type' | 'placeholder' | 'disabled' | 'readOnly' | 'className' | 'style' | 'children'>;
};
```
