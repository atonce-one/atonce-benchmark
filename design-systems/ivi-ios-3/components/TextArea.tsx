import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode, TextareaHTMLAttributes } from 'react';
import { Button } from './Button';
import { ArrowIcon } from './ArrowIcon';
import type { ComponentVariants, Multiline, PropMeta, Text } from './types';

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

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Part, not a section. A multiline field that grows, then scrolls, with a round send button; not a single-line field.
 * It grows, then scrolls, and submits with the round button. Do not confuse it with the single-line Input.
 * Copy one of these:
 * - Empty — <TextArea />.
 * - Filled · floating label — <TextArea placeholder="Ваш отзыв" defaultValue="Отличные актёры, интересная история и красивый финал." caption="Не раскрывайте сюжетные повороты" />.
 * - Disabled — <TextArea state="disabled" />.
 * - Read only — <TextArea placeholder="Ваш отзыв" defaultValue="Мне понравилось!" readOnly caption="Только чтение" />.
 * @labels ivi, component
 */
const TextArea = ({
    value, defaultValue = '', onChange, placeholder = 'Напишите сообщение',
    state, caption, hasCaption, onSubmit, disabled = false, readOnly = false,
    submitAriaLabel = 'Отправить', ariaLabel, className = '', textareaProps = {},
}: TextAreaProps) => {
    const fieldRef = useRef<HTMLTextAreaElement>(null);
    const generatedId = useId();
    const id = textareaProps.id || generatedId;
    const captionId = id + '-caption';
    const [localValue, setLocalValue] = useState(defaultValue);
    const [focused, setFocused] = useState(false);
    const text = value !== undefined ? value : localValue;
    const isDisabled = disabled || state === 'disabled';
    const active = state === 'active' || focused || (text ?? '').length > 0;
    const showCaption = (hasCaption ?? Boolean(caption)) && Boolean(caption);
    const describedBy = [textareaProps['aria-describedby'], showCaption && captionId].filter(Boolean).join(' ') || undefined;
    const resizeField = useCallback(() => {
        const field = fieldRef.current;
        if (!field) return;
        field.style.height = '0px';
        const height = Math.max(20, field.scrollHeight);
        field.style.height = Math.min(240, height) + 'px';
        field.style.overflowY = height > 240 ? 'auto' : 'hidden';
    }, []);
    useIsomorphicLayoutEffect(() => {
        resizeField();
    }, [text, active, resizeField]);
    useEffect(() => {
        const field = fieldRef.current;
        if (!field) return;
        const doc = field.ownerDocument;
        const view = doc.defaultView;
        let alive = true;
        let previousWidth = field.getBoundingClientRect().width;
        const resize = () => {
            if (!alive) return;
            const width = field.getBoundingClientRect().width;
            if (width !== previousWidth) {
                previousWidth = width;
                resizeField();
            }
        };
        const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
        observer?.observe(field);
        view?.addEventListener('resize', resize);
        doc.fonts?.ready.then(() => {
            if (alive) resizeField();
        });
        return () => {
            alive = false;
            observer?.disconnect();
            view?.removeEventListener('resize', resize);
        };
    }, [resizeField]);
    const submit = () => {
        if (isDisabled || readOnly || !text.trim()) return;
        onSubmit?.(text);
    };

    return (
        <div className={['flex w-full min-w-0 flex-col gap-1 font-sans text-text-base-primary', isDisabled ? 'field-disabled' : '', className].join(' ')}>
            <div
                className={[
                    'relative box-border flex min-h-12 w-full rounded-text-area bg-surface-base-elevated pr-1 pl-4',
                    active ? 'items-start py-4' : 'items-center py-3',
                ].join(' ')}
            >
                <div className="relative box-border flex min-w-0 flex-1 flex-col pr-11">
                    <label htmlFor={id} className={active ? 'truncate text-caption font-medium text-text-base-tertiary' : 'sr-only'}>
                        {placeholder}
                    </label>
                    <textarea
                        {...textareaProps}
                        id={id}
                        ref={fieldRef}
                        className="m-0 box-border block h-5 max-h-text-area-max min-h-5 w-full min-w-0 resize-none appearance-none overflow-x-hidden overflow-y-hidden rounded-none border-0 bg-transparent p-0 font-sans text-body font-medium text-text-base-primary caret-current outline-none wrap-anywhere scrollbar-text-area placeholder:text-text-base-tertiary placeholder:opacity-100 disabled:text-fill-current disabled:opacity-100"
                        rows={1}
                        value={text}
                        placeholder={active ? undefined : placeholder}
                        disabled={isDisabled}
                        readOnly={readOnly}
                        aria-label={ariaLabel ?? textareaProps['aria-label']}
                        aria-describedby={describedBy}
                        onChange={(event) => {
                            if (isDisabled || readOnly) return;
                            const next = event.currentTarget.value;
                            if (value === undefined) setLocalValue(next);
                            onChange?.(next);
                        }}
                        onFocus={(event) => {
                            setFocused(true);
                            textareaProps.onFocus?.(event);
                        }}
                        onBlur={(event) => {
                            setFocused(false);
                            textareaProps.onBlur?.(event);
                        }}
                        onKeyDown={(event) => {
                            textareaProps.onKeyDown?.(event);
                            if (!event.defaultPrevented && !event.nativeEvent.isComposing && event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
                                event.preventDefault();
                                submit();
                            }
                        }}
                    />
                </div>
                <span className="absolute right-1 bottom-1 flex">
                    <Button
                        style="primary"
                        size={40}
                        rounding="pill"
                        paddingX="empty"
                        assetOnly
                        assetSize="small"
                        leftSide={<ArrowIcon name="tail_up" size={16} color="currentColor" />}
                        ariaLabel={submitAriaLabel}
                        disabled={isDisabled || readOnly}
                        onClick={submit}
                    />
                </span>
            </div>
            {showCaption && (
                <span id={captionId} className="pl-4 text-caption font-regular text-text-base-tertiary wrap-anywhere">
                    {caption}
                </span>
            )}
        </div>
    );
};

export const textAreaMeta = {
    onChange: { hidden: true },
    onSubmit: { hidden: true },
    ariaLabel: { hidden: true },
    className: { hidden: true },
    textareaProps: { hidden: true },
    submitAriaLabel: { hidden: true },
    hasCaption: { hidden: true },
    caption: { hideable: true },
} satisfies PropMeta<TextAreaProps>;

export const textAreaVariants = [
    { name: 'Empty', element: <TextArea placeholder="Ваш отзыв" caption="Расскажите о впечатлениях" /> },
    { name: 'One line', element: <TextArea placeholder="Ваш отзыв" defaultValue="Мне понравилось!" /> },
    {
        name: 'Filled · floating label',
        element: <TextArea placeholder="Ваш отзыв" defaultValue="Отличные актёры, интересная история и красивый финал." caption="Не раскрывайте сюжетные повороты" />,
    },
    { name: 'Disabled', element: <TextArea state="disabled" placeholder="Напишите сообщение" caption="Отзывы временно недоступны" /> },
    { name: 'Read only', element: <TextArea placeholder="Ваш отзыв" defaultValue="Мне понравилось!" readOnly caption="Только чтение" /> },
] satisfies ComponentVariants;

const PREVIEW_STATES = ['inactive', 'active', 'disabled'] as const;
const PREVIEW_TEXT = 'Хочу поделиться впечатлениями о фильме.\nОтличные актёры, интересная история и красивый финал.';
const PREVIEW_LONG_TEXT = Array(16).fill('Интересная история, которую хочется обсудить.').join('\n');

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
    const [sent, setSent] = useState('');
    const [value, setValue] = useState('');
    return (
        <div className="box-border grid w-full gap-8 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <Heading>TextArea · App · все состояния и caption</Heading>
            <div className="grid items-start gap-6 tablet:grid-cols-2">
                {PREVIEW_STATES.flatMap((state) =>
                    [true, false].map((withCaption) => (
                        <Sample key={state + withCaption} caption={`${state} · ${withCaption ? 'с подписью' : 'без подписи'}`}>
                            <TextArea
                                state={state}
                                placeholder="Placeholder"
                                defaultValue={state === 'active' ? PREVIEW_TEXT : ''}
                                caption="Caption"
                                hasCaption={withCaption}
                                onSubmit={setSent}
                            />
                        </Sample>
                    )),
                )}
                <Sample caption="active · пустое поле с плавающей подписью">
                    <TextArea state="active" placeholder="Placeholder" caption="Caption" onSubmit={setSent} />
                </Sample>
                <Sample caption="disabled · заполненное поле">
                    <TextArea state="disabled" placeholder="Placeholder" defaultValue={PREVIEW_TEXT} caption="Caption" />
                </Sample>
                <Sample caption="readOnly · заполненное поле">
                    <TextArea placeholder="Placeholder" defaultValue={PREVIEW_TEXT} readOnly caption="Только чтение" />
                </Sample>
                <Sample caption="Одна строка">
                    <TextArea placeholder="Placeholder" defaultValue="Мне понравилось!" onSubmit={setSent} />
                </Sample>
                <Sample caption="Много строк · внутренний скролл · без caption">
                    <TextArea placeholder="Ваш отзыв" defaultValue={PREVIEW_LONG_TEXT} onSubmit={setSent} />
                </Sample>
                <Sample caption="Длинная подпись под полем">
                    <TextArea
                        placeholder="Ваш отзыв"
                        defaultValue={PREVIEW_TEXT}
                        caption="Расскажите, что понравилось в фильме. Пожалуйста, не раскрывайте сюжетные повороты и финал."
                        onSubmit={setSent}
                    />
                </Sample>
            </div>
            <section className="grid min-w-0 content-start gap-3">
                <Heading>Управляемый ввод и отправка</Heading>
                <TextArea
                    placeholder="Напишите сообщение"
                    value={value}
                    onChange={setValue}
                    onSubmit={setSent}
                    caption="Enter — новая строка; Ctrl/Cmd+Enter или кнопка — отправка."
                />
                <p className="m-0 text-caption font-regular text-text-base-tertiary wrap-anywhere" role="status">
                    {sent ? 'Отправлено: ' + sent : 'Отправленный текст появится здесь.'}
                </p>
            </section>
        </div>
    );
};

export { TextArea };
export { Preview as TextAreaPreview };
