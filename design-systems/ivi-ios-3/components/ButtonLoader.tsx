import type { ComponentVariants, PropMeta, Text } from './types';

type ButtonLoaderSize = 16 | 20;

type ButtonLoaderProps = {
    size?: ButtonLoaderSize;
    className?: Text;
};

const SIZE_CLASS: Record<ButtonLoaderSize, string> = {
    16: 'size-4',
    20: 'size-5',
};

/**
 * Part, not a section. A spinning loader glyph for a button, field or avatar; not the button itself.
 * It only shows progress inside a button, a field or an avatar. Do not choose it instead of Button.
 * Copy one of these:
 * - Inherits slot · 16 — <ButtonLoader />.
 * - Small · 16 — <ButtonLoader size={16} />.
 * - Medium · 20 — <ButtonLoader size={20} />.
 * @labels ivi, component
 */
const ButtonLoader = ({ size, className = '' }: ButtonLoaderProps) => (
    <span
        aria-hidden="true"
        className={['flex shrink-0 items-center justify-center', size ? SIZE_CLASS[size] : 'size-button-asset', className].join(' ')}
    >
        <span className="block size-full bg-current mask-button-loader animate-spin motion-reduce:animate-none" />
    </span>
);

export const buttonLoaderMeta = {
    className: { hidden: true },
} satisfies PropMeta<ButtonLoaderProps>;

export const buttonLoaderVariants = [
    { name: 'Inherits slot · 16', element: <ButtonLoader /> },
    { name: 'Small · 16', element: <ButtonLoader size={16} /> },
    { name: 'Medium · 20', element: <ButtonLoader size={20} /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="flex flex-col gap-6 bg-surface-base-page p-6 font-sans text-text-base-primary">
        <h3 className="text-body-l font-medium">ButtonLoader · размеры</h3>
        <div className="flex flex-wrap items-center gap-4">
            <ButtonLoader size={16} />
            <ButtonLoader size={20} />
            <ButtonLoader size={20} className="text-text-brand-primary" />
        </div>
    </div>
);

export { ButtonLoader };
export { Preview as ButtonLoaderPreview };
