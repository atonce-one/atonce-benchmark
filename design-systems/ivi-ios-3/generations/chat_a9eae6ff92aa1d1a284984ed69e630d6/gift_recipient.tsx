import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';

type GiftContactType = 'email' | 'phone';
type GiftDeliveryMode = 'now' | 'date';

type GiftRecipientValues = {
    name: string;
    contactType: GiftContactType;
    contact: string;
    message: string;
    deliveryMode: GiftDeliveryMode;
    date: string;
};

const EMPTY_VALUES: GiftRecipientValues = {
    name: '',
    contactType: 'email',
    contact: '',
    message: '',
    deliveryMode: 'now',
    date: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const isValidContact = (type: GiftContactType, contact: string) => {
    const trimmed = contact.trim();
    if (!trimmed) return false;
    if (type === 'email') return EMAIL_PATTERN.test(trimmed);
    if (!/^\+?[\d\s\-()]+$/.test(trimmed)) return false;
    const digits = trimmed.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15;
};

type ToggleOption<T extends string> = { value: T; label: string };

const Toggle = <T extends string>({ options, value, onChange, ariaLabel }: {
    options: ToggleOption<T>[];
    value: T;
    onChange: (value: T) => void;
    ariaLabel: string;
}) => (
    <div role="group" aria-label={ariaLabel} className="grid grid-cols-2 gap-2">
        {options.map((option) => (
            <Button
                key={option.value}
                label={option.label}
                style={option.value === value ? 'secondaryOverlay' : 'tertiarySubtle'}
                size={40}
                rounding="base"
                fullWidth
                ariaPressed={option.value === value}
                onClick={() => onChange(option.value)}
            />
        ))}
    </div>
);

const GiftRecipientForm = ({
    submitLabel = 'Continue',
    nameLabel = "Recipient's name",
    emailLabel = 'Email',
    phoneLabel = 'Phone number',
    messageLabel = 'Personal message',
    dateLabel = 'Delivery date',
    emailError = 'Check the email address',
    phoneError = 'Check the phone number',
}: {
    submitLabel?: string;
    nameLabel?: string;
    emailLabel?: string;
    phoneLabel?: string;
    messageLabel?: string;
    dateLabel?: string;
    emailError?: string;
    phoneError?: string;
}) => {
    const [values, setValues] = useState<GiftRecipientValues>(EMPTY_VALUES);
    const [contactTouched, setContactTouched] = useState(false);

    const set = <K extends keyof GiftRecipientValues>(key: K, next: GiftRecipientValues[K]) =>
        setValues((current) => ({ ...current, [key]: next }));

    const contactValid = isValidContact(values.contactType, values.contact);
    const showContactError = contactTouched && values.contact.trim().length > 0 && !contactValid;
    const dateReady = values.deliveryMode === 'now' || values.date.length > 0;
    const enabled = values.name.trim().length > 0 && contactValid && dateReady;

    const switchContactType = (next: GiftContactType) => {
        if (next === values.contactType) return;
        setContactTouched(false);
        setValues((current) => ({ ...current, contactType: next, contact: '' }));
    };

    const submit = () => {
        if (!enabled) return;
    };

    return (
        <Section spacingTop={4} spacingBottom={6}>
            <form
                noValidate
                className="flex w-full min-w-0 flex-col gap-3"
                onSubmit={(event) => {
                    event.preventDefault();
                    submit();
                }}
            >
                <Input
                    rounding="base"
                    placeholder={nameLabel}
                    value={values.name}
                    onChange={(next) => set('name', next)}
                    inputProps={{ autoComplete: 'name' }}
                />
                <Toggle
                    ariaLabel="Contact type"
                    options={[
                        { value: 'email', label: emailLabel },
                        { value: 'phone', label: 'Phone' },
                    ]}
                    value={values.contactType}
                    onChange={switchContactType}
                />
                <Input
                    key={values.contactType}
                    rounding="base"
                    type={values.contactType === 'email' ? 'email' : 'tel'}
                    placeholder={values.contactType === 'email' ? emailLabel : phoneLabel}
                    value={values.contact}
                    onChange={(next) => set('contact', next)}
                    reaction={showContactError ? 'error' : 'normal'}
                    caption={showContactError ? (values.contactType === 'email' ? emailError : phoneError) : undefined}
                    hasCaption={showContactError}
                    inputProps={{
                        inputMode: values.contactType === 'email' ? 'email' : 'tel',
                        autoComplete: values.contactType === 'email' ? 'email' : 'tel',
                        onBlur: () => setContactTouched(true),
                    }}
                />
                <Input
                    rounding="base"
                    placeholder={messageLabel}
                    value={values.message}
                    onChange={(next) => set('message', next)}
                    hasCaption={false}
                />
                <Toggle
                    ariaLabel="Delivery"
                    options={[
                        { value: 'now', label: 'Now' },
                        { value: 'date', label: 'Choose date' },
                    ]}
                    value={values.deliveryMode}
                    onChange={(next) => set('deliveryMode', next)}
                />
                {values.deliveryMode === 'date' && (
                    <Input
                        rounding="base"
                        type="date"
                        placeholder={dateLabel}
                        value={values.date}
                        onChange={(next) => set('date', next)}
                    />
                )}
                <Button
                    label={submitLabel}
                    style="primary"
                    size={48}
                    fullWidth
                    disabled={!enabled}
                    onClick={submit}
                />
            </form>
        </Section>
    );
};

/**
 * ## Page: Gift · Recipient
 *
 * Step 3 of the gift purchase. Navbar with back and title pinned at the top;
 * the body is one recipient form section with a full-width Continue button.
 */
function GiftRecipientScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Recipient"
                    surface="opaque"
                />
            </Sticky>

            <GiftRecipientForm
                submitLabel="Continue"
                nameLabel="Recipient's name"
                emailLabel="Email"
                phoneLabel="Phone number"
                messageLabel="Personal message"
                dateLabel="Delivery date"
                emailError="Check the email address"
                phoneError="Check the phone number"
            />
        </>
    );
}

export { GiftRecipientScreen };
