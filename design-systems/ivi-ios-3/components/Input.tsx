import { useId, useRef, useState } from 'react';
import type { HTMLInputTypeAttribute, InputHTMLAttributes, ReactNode } from 'react';
import { Button } from './Button';
import { ButtonLoader } from './ButtonLoader';
import { DefaultIcon } from './DefaultIcon';
import { ArrowIcon } from './ArrowIcon';
import type { ComponentVariants, PropMeta, Text } from './types';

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

const TRAILING_SLOT_CLASS: Record<InputTrailingType, string> = {
    icon: 'ml-4 w-4',
    loader: 'ml-4 w-4',
    button: 'ml-4 -mr-3 w-10',
    password: 'ml-2 -mr-2 w-8',
};

/**
 * Part, not a section. A single-line text field with a floating label and an optional icon or button inside; not a multiline note and not a search screen.
 * Use it in a form or inside search. Do not confuse it with TextArea or with the whole SearchPanel.
 * Copy one of these:
 * - Search · empty — <Input rounding="pill" floatingLabel={false} type="search" />.
 * - Search · loading — <Input rounding="pill" floatingLabel={false} type="search" placeholder="Ищем" defaultValue="Детектив" rightSideType="loader" />.
 * - Filled with caption — <Input placeholder="Ваше имя" defaultValue="Анна" caption="Как к вам обращаться" />.
 * - Password — <Input type="password" defaultValue="qwerty123" hasLeftSide />.
 * - Error — <Input type="email" reaction="error" defaultValue="example@" />.
 * - Submit button — <Input defaultValue="IVI2026" rightSideType="button" />.
 * - Disabled — <Input rounding="pill" floatingLabel={false} type="search" disabled />.
 * @labels ivi, component
 */
const Input = ({
    rounding = 'base', floatingLabel = true,
    value, defaultValue = '', onChange, placeholder = 'Введите текст', status,
    reaction = 'normal', caption, hasCaption, type = 'text',
    leftSide, rightSide, leftSideType = 'icon', rightSideType,
    hasLeftSide, hasRightSide, onLeftClick, onRightClick,
    leftAriaLabel = 'Действие слева', rightAriaLabel = 'Действие справа',
    hidePassword, defaultHidePassword = true, onHidePasswordChange,
    disabled = false, readOnly = false, ariaLabel, className = '', inputProps = {},
}: InputProps) => {
    const fieldRef = useRef<HTMLInputElement>(null);
    const generatedId = useId();
    const id = inputProps.id || generatedId;
    const captionId = id + '-caption';
    const [localValue, setLocalValue] = useState(defaultValue);
    const [focused, setFocused] = useState(false);
    const [localHidden, setLocalHidden] = useState(defaultHidePassword);
    const text = value !== undefined ? value : localValue;
    const hidden = hidePassword !== undefined ? hidePassword : localHidden;
    const isPassword = type === 'password' || rightSideType === 'password';
    const trailingType = rightSideType || (isPassword ? 'password' : 'icon');
    const active = floatingLabel && (status === 'active' || focused || (text ?? '').length > 0);
    const showCaption = (hasCaption ?? Boolean(caption)) && Boolean(caption);
    const showLeft = hasLeftSide ?? (leftSide != null || leftSideType === 'button');
    const showRight = hasRightSide ?? (rightSide != null || trailingType !== 'icon');
    const busy = showRight && trailingType === 'loader';
    const error = reaction === 'error';
    const describedBy = [inputProps['aria-describedby'], showCaption && captionId].filter(Boolean).join(' ') || undefined;
    const togglePassword = () => {
        if (disabled) return;
        if (hidePassword === undefined) setLocalHidden(!hidden);
        onHidePasswordChange?.(!hidden);
        fieldRef.current?.focus();
    };

    const placeholderClass = !floatingLabel
        ? 'placeholder:text-input-search-placeholder search-cancel-none'
        : error
          ? 'placeholder:text-text-error-subtle'
          : 'placeholder:text-text-base-tertiary';

    return (
        <div className={['flex w-full min-w-0 flex-col gap-1 font-sans text-text-base-primary', disabled ? 'field-disabled' : '', className].join(' ')}>
            <div
                className={[
                    'box-border flex h-12 min-h-12 w-full items-center bg-surface-base-elevated px-4 py-1.5',
                    rounding === 'pill' ? 'rounded-full' : 'rounded-lg',
                    floatingLabel ? '' : 'focus-within:inset-ring focus-within:inset-ring-border-overlay-primary',
                ].join(' ')}
            >
                {showLeft && (
                    <span
                        className={[
                            'flex flex-none items-center justify-center',
                            error ? 'text-text-error-primary' : 'text-text-base-tertiary',
                            leftSideType === 'button' ? '-ml-4 mr-0 w-12 *:text-inherit' : 'mr-4 w-4',
                        ].join(' ')}
                    >
                        {leftSideType === 'button' ? (
                            <Button
                                style="tertiary"
                                size={48}
                                paddingX="empty"
                                assetOnly
                                assetSize="small"
                                leftSide={leftSide ?? <DefaultIcon name="avatar" size={16} color="currentColor" />}
                                ariaLabel={leftAriaLabel}
                                disabled={disabled}
                                onClick={onLeftClick}
                            />
                        ) : (
                            leftSide ?? <DefaultIcon name="avatar" size={16} color="currentColor" />
                        )}
                    </span>
                )}
                <div
                    className={[
                        'relative flex min-w-0 flex-1 flex-col justify-center',
                        active ? 'min-h-9' : !floatingLabel ? 'min-h-5' : '',
                    ].join(' ')}
                >
                    <label
                        htmlFor={id}
                        className={
                            active
                                ? `block truncate text-caption font-medium ${error ? 'text-text-error-subtle' : 'text-text-base-tertiary'}`
                                : 'sr-only'
                        }
                    >
                        {placeholder}
                    </label>
                    <input
                        {...inputProps}
                        ref={fieldRef}
                        id={id}
                        className={[
                            'm-0 box-border block h-5 w-full min-w-0 appearance-none rounded-none border-0 bg-transparent p-0 font-sans text-body font-medium caret-current outline-none',
                            'placeholder:opacity-100 disabled:text-fill-current disabled:opacity-100',
                            error ? 'text-text-error-primary' : 'text-text-base-primary',
                            placeholderClass,
                        ].join(' ')}
                        type={isPassword ? (hidden ? 'password' : 'text') : type}
                        value={text}
                        placeholder={active ? undefined : placeholder}
                        disabled={disabled}
                        readOnly={readOnly}
                        aria-label={ariaLabel ?? inputProps['aria-label']}
                        aria-invalid={error ? true : inputProps['aria-invalid']}
                        aria-describedby={describedBy}
                        aria-busy={busy || undefined}
                        onChange={(event) => {
                            if (disabled || readOnly) return;
                            const next = event.currentTarget.value;
                            if (value === undefined) setLocalValue(next);
                            onChange?.(next);
                        }}
                        onFocus={(event) => {
                            setFocused(true);
                            inputProps.onFocus?.(event);
                        }}
                        onBlur={(event) => {
                            setFocused(false);
                            inputProps.onBlur?.(event);
                        }}
                    />
                </div>
                {showRight && (
                    <span className={`flex flex-none items-center justify-center text-text-base-primary ${TRAILING_SLOT_CLASS[trailingType]}`}>
                        {trailingType === 'loader' ? (
                            <ButtonLoader size={16} />
                        ) : trailingType === 'button' ? (
                            <Button
                                style="primary"
                                size={40}
                                paddingX="empty"
                                assetOnly
                                assetSize="small"
                                leftSide={rightSide ?? <ArrowIcon name="right" size={16} color="currentColor" />}
                                ariaLabel={rightAriaLabel}
                                disabled={disabled}
                                onClick={onRightClick}
                            />
                        ) : trailingType === 'password' ? (
                            <Button
                                style="tertiary"
                                size={32}
                                paddingX="empty"
                                assetOnly
                                assetSize="small"
                                leftSide={<DefaultIcon name={hidden ? 'show' : 'hide'} size={16} color="currentColor" />}
                                ariaLabel={hidden ? 'Показать пароль' : 'Скрыть пароль'}
                                disabled={disabled}
                                onClick={togglePassword}
                            />
                        ) : (
                            rightSide
                        )}
                    </span>
                )}
            </div>
            {showCaption && (
                <span
                    id={captionId}
                    className={`pl-3 text-caption font-regular wrap-anywhere ${error ? 'text-text-error-primary' : 'text-text-base-tertiary'}`}
                    role={error ? 'alert' : undefined}
                >
                    {caption}
                </span>
            )}
        </div>
    );
};

export const inputMeta = {
    onChange: { hidden: true },
    leftSide: { hidden: true },
    rightSide: { hidden: true },
    onLeftClick: { hidden: true },
    onRightClick: { hidden: true },
    leftAriaLabel: { hidden: true },
    rightAriaLabel: { hidden: true },
    hidePassword: { hidden: true },
    defaultHidePassword: { hidden: true },
    onHidePasswordChange: { hidden: true },
    ariaLabel: { hidden: true },
    className: { hidden: true },
    inputProps: { hidden: true },
    hasCaption: { hidden: true },
    hasLeftSide: { hidden: true },
    hasRightSide: { hidden: true },
    caption: { hideable: true },
    value: { hidden: true },
} satisfies PropMeta<InputProps>;

export const inputVariants = [
    { name: 'Search · empty', element: <Input rounding="pill" floatingLabel={false} type="search" placeholder="Пиши, как хочешь" /> },
    { name: 'Search · loading', element: <Input rounding="pill" floatingLabel={false} type="search" placeholder="Ищем" defaultValue="Детектив" rightSideType="loader" /> },
    { name: 'Filled with caption', element: <Input placeholder="Ваше имя" defaultValue="Анна" caption="Как к вам обращаться" /> },
    { name: 'Password', element: <Input placeholder="Пароль" type="password" defaultValue="qwerty123" hasLeftSide caption="Не меньше 8 символов" /> },
    { name: 'Error', element: <Input placeholder="Электронная почта" type="email" reaction="error" defaultValue="example@" caption="Проверьте адрес электронной почты" /> },
    { name: 'Submit button', element: <Input placeholder="Промокод" defaultValue="IVI2026" rightSideType="button" /> },
    { name: 'Disabled', element: <Input rounding="pill" floatingLabel={false} type="search" placeholder="Поиск недоступен" disabled /> },
] satisfies ComponentVariants;

const PREVIEW_REACTIONS = ['normal', 'error'] as const;
const PREVIEW_STATUSES = ['inactive', 'active'] as const;
const PREVIEW_LEFT_SLOTS = ['none', 'icon', 'button'] as const;
const PREVIEW_RIGHT_SLOTS = ['none', 'icon', 'button', 'loader', 'password'] as const;

const Sample = ({ caption, children }: { caption: string; children: ReactNode }) => (
    <section className="grid min-w-0 content-start gap-3">
        <p className="m-0 text-caption font-regular text-text-base-tertiary wrap-anywhere">{caption}</p>
        {children}
    </section>
);

const Heading = ({ children }: { children: ReactNode }) => (
    <h3 className="m-0 text-body-l font-medium text-text-base-secondary">{children}</h3>
);

const Preview = () => {
    const [message, setMessage] = useState('');
    const [liveValue, setLiveValue] = useState('');
    return (
        <div className="box-border grid w-full gap-8 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <Heading>Поиск · капсула без плавающей подписи</Heading>
            <div className="grid items-start gap-6 tablet:grid-cols-2">
                <Input rounding="pill" floatingLabel={false} type="search" placeholder="Пиши, как хочешь" />
                <Input rounding="pill" floatingLabel={false} type="search" placeholder="Пиши, как хочешь" defaultValue="Лёгкий фильм на вечер" />
                <Input rounding="pill" floatingLabel={false} type="search" placeholder="Ищем" defaultValue="Детектив" rightSideType="loader" />
                <Input rounding="pill" floatingLabel={false} type="search" placeholder="Поиск недоступен" disabled />
            </div>
            <Heading>Input · App · состояния, пароль и caption</Heading>
            {[true, false].map((withCaption) => (
                <section key={String(withCaption)} className="grid gap-5">
                    <Heading>{withCaption ? 'С подписью' : 'Без подписи'}</Heading>
                    <div className="grid items-start gap-6 tablet:grid-cols-2">
                        {PREVIEW_STATUSES.flatMap((status) =>
                            PREVIEW_REACTIONS.flatMap((reaction) =>
                                [false, true].map((hidden) => (
                                    <Sample key={[status, reaction, hidden].join('-')} caption={`${status} · ${reaction} · password ${hidden ? 'hidden' : 'visible'}`}>
                                        <Input
                                            placeholder="Placeholder"
                                            status={status}
                                            reaction={reaction}
                                            defaultValue={status === 'active' ? 'Input text' : ''}
                                            type="password"
                                            defaultHidePassword={hidden}
                                            hasLeftSide
                                            hasCaption={withCaption}
                                            caption="Caption"
                                        />
                                    </Sample>
                                )),
                            ),
                        )}
                    </div>
                </section>
            ))}
            <Heading>Левый × правый слот · все 15 комбинаций</Heading>
            <div className="grid items-start gap-6 tablet:grid-cols-2">
                {PREVIEW_LEFT_SLOTS.flatMap((left) =>
                    PREVIEW_RIGHT_SLOTS.map((right) => (
                        <Sample key={left + right} caption={`left=${left} · right=${right}`}>
                            <Input
                                placeholder="Placeholder"
                                defaultValue="Input text"
                                hasLeftSide={left !== 'none'}
                                leftSideType={left === 'button' ? 'button' : 'icon'}
                                hasRightSide={right !== 'none'}
                                rightSideType={right === 'none' ? 'icon' : right}
                                rightSide={right === 'icon' ? <DefaultIcon name="hide" size={16} color="currentColor" /> : undefined}
                                caption="Caption"
                                onLeftClick={() => setMessage('Левая кнопка')}
                                onRightClick={() => setMessage('Правая кнопка')}
                            />
                        </Sample>
                    )),
                )}
            </div>
            <Heading>Disabled и readOnly</Heading>
            <div className="grid items-start gap-6 tablet:grid-cols-2">
                {PREVIEW_REACTIONS.flatMap((reaction) =>
                    [false, true].map((filled) => (
                        <Sample key={reaction + filled} caption={`disabled · ${reaction} · ${filled ? 'filled' : 'empty'}`}>
                            <Input
                                placeholder="Placeholder"
                                defaultValue={filled ? 'Input text' : ''}
                                caption="Caption"
                                type="password"
                                defaultHidePassword={false}
                                hasLeftSide
                                reaction={reaction}
                                disabled
                            />
                        </Sample>
                    )),
                )}
                <Sample caption="readOnly · текст доступен для выделения">
                    <Input placeholder="Номер договора" value="1234 5678" caption="Только чтение" readOnly />
                </Sample>
                <Sample caption="Длинная подпись">
                    <Input
                        placeholder="Электронная почта"
                        type="email"
                        reaction="error"
                        defaultValue="example@"
                        caption="Проверьте адрес электронной почты: после символа @ должно быть указано полное имя домена."
                    />
                </Sample>
            </div>
            <section className="grid min-w-0 content-start gap-3">
                <Heading>Управляемый ввод</Heading>
                <Input placeholder="Ваше имя" value={liveValue} onChange={setLiveValue} caption="Можно вводить текст" />
                <p className="m-0 text-caption font-regular text-text-base-tertiary wrap-anywhere" role="status">
                    {message || 'Введено: ' + (liveValue || '—')}
                </p>
            </section>
        </div>
    );
};

export { Input };
export { Preview as InputPreview };
