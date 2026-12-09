import { useState } from 'react';
import type { ReactNode } from 'react';
import { DefaultIcon } from './DefaultIcon';
import { ButtonLoader } from './ButtonLoader';
import { useButtonInteraction } from './internal/use-button-interaction';
import type { ComponentVariants, PropMeta, Text } from './types';

type ButtonStyle = "success" | "primary" | "secondaryOverlay" | "secondaryBlur" | "tertiary" | "tertiarySubtle" | "player" | "playerBlur" | "lightBlur" | "lightOverlay" | "highlight" | "outline" | "promo" | "plate" | "selected" | "white" | "brandOutline" | "kioshi" | "makoto" | "honoto" | "ran" | "toshi" | "dafu" | "betane" | "tefumi" | "etose" | "hokan" | "iekichi" | "setada" | "esano" | "eri";
type ButtonSize = 24 | 32 | 40 | 46 | 48 | 56 | 64 | "24" | "32" | "40" | "46" | "48" | "56" | "64" | "sindel" | "cyrax" | "shinnok" | "kabal" | "motaro" | "sybre" | "sheeva" | "jax" | "pest" | "kame" | "goro" | "ermak" | "drahmin" | "brant" | "kenshi";
type ButtonAssetSize = "xxsmall" | "xsmall" | "small" | "medium" | "large" | "xlarge" | "xxlarge";
type ButtonPadding = "empty" | "narrow" | "base";
type ButtonAlign = "left" | "center";

type ButtonProps = {
    label?: Text;
    children?: ReactNode;
    style?: ButtonStyle;
    size?: ButtonSize;
    state?: "idle" | "pressed" | "disabled";
    textAlign?: ButtonAlign;
    iconMode?: "noIcon" | "withIcon" | "onlyIcon" | "withLoader" | "onlyLoader";
    hasBulb?: boolean;
    hasBadge?: boolean;
    badgeValue?: number | string;
    secondaryText?: Text;
    icon?: ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    fullWidth?: boolean;
    rounding?: "base" | "pill";
    paddingX?: ButtonPadding;
    assetSize?: ButtonAssetSize;
    leftSide?: ReactNode;
    rightSide?: ReactNode;
    hasLeftSide?: boolean;
    hasRightSide?: boolean;
    assetOnly?: boolean;
    hasExtraText?: boolean;
    ariaLabel?: Text;
    ariaPressed?: boolean;
    href?: Text;
};

type ButtonVariant = Exclude<ButtonStyle, "kioshi" | "makoto" | "hokan" | "setada" | "esano" | "iekichi" | "highlight" | "outline" | "promo" | "plate" | "selected" | "white" | "brandOutline">;
type ButtonHeight = 24 | 32 | 40 | 46 | 48 | 56 | 64;

const STYLE_VARIANT: Record<ButtonStyle, ButtonVariant> = {
    success: "success",
    primary: "primary",
    secondaryOverlay: "secondaryOverlay",
    secondaryBlur: "secondaryBlur",
    tertiary: "tertiary",
    tertiarySubtle: "tertiarySubtle",
    player: "player",
    playerBlur: "playerBlur",
    lightBlur: "lightBlur",
    lightOverlay: "lightOverlay",
    honoto: "honoto",
    ran: "ran",
    toshi: "toshi",
    dafu: "dafu",
    betane: "betane",
    tefumi: "tefumi",
    etose: "etose",
    eri: "eri",
    highlight: "honoto",
    outline: "ran",
    promo: "toshi",
    plate: "dafu",
    selected: "betane",
    white: "tefumi",
    brandOutline: "eri",
    kioshi: "primary",
    makoto: "secondaryOverlay",
    hokan: "tertiary",
    setada: "tertiary",
    esano: "tertiarySubtle",
    iekichi: "player",
};

const SIZE_HEIGHT: Record<ButtonSize, ButtonHeight> = {
    24: 24, 32: 32, 40: 40, 46: 46, 48: 48, 56: 56, 64: 64,
    sindel: 24, cyrax: 32, shinnok: 40, kabal: 48, motaro: 48, sybre: 48, sheeva: 56, jax: 64, pest: 48,
    kame: 40, goro: 40, ermak: 48, drahmin: 40, brant: 40, kenshi: 46,
};

// Background and text colour at rest.
const SURFACE_CLASS: Record<ButtonVariant, string> = {
    success: "bg-surface-success-primary text-text-base-primary",
    primary: "bg-surface-brand-primary text-text-base-primary",
    secondaryOverlay: "bg-surface-base-plate text-text-base-primary",
    secondaryBlur: "bg-surface-base-plate text-text-base-primary",
    tertiary: "bg-transparent text-text-base-primary",
    tertiarySubtle: "bg-transparent text-text-base-tertiary",
    player: "bg-surface-player-primary text-text-base-primary",
    playerBlur: "bg-surface-overlay-black24 text-text-base-primary",
    lightBlur: "bg-surface-base-elevated text-text-base-primary",
    lightOverlay: "bg-surface-base-elevated text-text-base-primary",
    honoto: "bg-button-honoto-bg text-text-base-primary",
    ran: "bg-transparent text-text-base-primary",
    toshi: "bg-button-promo-gradient text-text-base-primary",
    dafu: "bg-surface-base-plate text-text-base-primary",
    betane: "bg-surface-base-selected text-text-base-primary",
    tefumi: "bg-button-legacy-white text-text-inverse-primary",
    etose: "bg-transparent text-text-base-primary",
    eri: "bg-transparent text-text-brand-primary",
};

// Background and text colour for `state="pressed"`; styles without a pressed look keep the rest look.
const PRESSED_SURFACE_CLASS: Partial<Record<ButtonVariant, string>> = {
    success: "bg-button-success-pressed text-text-base-primary",
    primary: "bg-button-primary-pressed text-text-base-primary",
    tertiarySubtle: "bg-transparent text-text-base-primary",
    player: "bg-button-player-pressed text-text-base-primary",
    lightBlur: "bg-surface-base-plate text-text-base-primary",
    lightOverlay: "bg-surface-base-plate text-text-base-primary",
};

const DECOR_CLASS: Record<ButtonVariant, string> = {
    success: "",
    primary: "",
    secondaryOverlay: "",
    secondaryBlur: "backdrop-blur-button-strong",
    tertiary: "",
    tertiarySubtle: "",
    player: "",
    playerBlur: "backdrop-blur-button-strong",
    lightBlur: "backdrop-blur-button-light",
    lightOverlay: "",
    honoto: "",
    ran: "border border-button-ran-border",
    toshi: "shadow-button-promo",
    dafu: "group",
    betane: "",
    tefumi: "",
    etose: "border border-button-ran-border",
    eri: "border border-border-brand-primary",
};

// Hover and press feedback; applied only while the button is enabled.
const INTERACTIVE_CLASS: Record<ButtonVariant, string> = {
    success: "hover:bg-button-success-hover active:bg-button-success-pressed",
    primary: "active:bg-button-primary-pressed",
    secondaryOverlay: "",
    secondaryBlur: "",
    tertiary: "",
    tertiarySubtle: "active:text-text-base-primary",
    player: "active:bg-button-player-pressed",
    playerBlur: "",
    lightBlur: "active:bg-surface-base-plate",
    lightOverlay: "active:bg-surface-base-plate",
    honoto: "hover:bg-button-honoto-hover",
    ran: "hover:bg-surface-base-plate hover:border-button-ran-border-hover",
    toshi: "hover:shadow-button-promo-hover",
    dafu: "hover:bg-surface-base-elevated",
    betane: "hover:bg-button-legacy-white24",
    tefumi: "hover:bg-button-legacy-white88",
    etose: "hover:bg-surface-base-plate hover:border-button-ran-border-hover",
    eri: "hover:bg-button-legacy-brand12",
};

const HEIGHT_CLASS: Record<ButtonHeight, string> = {
    24: "h-6 text-body",
    32: "h-8 text-body",
    40: "h-10 text-body",
    46: "h-button-46 text-body",
    48: "h-12 text-body",
    56: "h-14 text-body",
    64: "h-16 text-title-s",
};

const RADIUS_CLASS: Record<ButtonHeight, string> = {
    24: "rounded-button-24",
    32: "rounded-button-32",
    40: "rounded-md",
    46: "rounded-md",
    48: "rounded-lg",
    56: "rounded-lg",
    64: "rounded-button-64",
};

const ASSET_ONLY_WIDTH_CLASS: Record<ButtonHeight, string> = {
    24: "w-6 min-w-6",
    32: "w-8 min-w-8",
    40: "w-10 min-w-10",
    46: "w-button-46 min-w-button-46",
    48: "w-12 min-w-12",
    56: "w-14 min-w-14",
    64: "w-16 min-w-16",
};

const ASSET_ONLY_FULL_WIDTH_CLASS: Record<ButtonHeight, string> = {
    24: "w-full min-w-6",
    32: "w-full min-w-8",
    40: "w-full min-w-10",
    46: "w-full min-w-button-46",
    48: "w-full min-w-12",
    56: "w-full min-w-14",
    64: "w-full min-w-16",
};

const PADDING_CLASS: Record<ButtonPadding, string> = {
    empty: "px-0",
    narrow: "px-3",
    base: "px-4",
};

const ALIGN_CLASS: Record<ButtonAlign, string> = {
    left: "justify-start text-left",
    center: "justify-center text-center",
};

const TEXT_BLOCK_ALIGN_CLASS: Record<ButtonAlign, string> = {
    left: "items-start",
    center: "items-center",
};

const ASSET_CLASS: Record<ButtonAssetSize, string> = {
    xxsmall: "button-asset-xxsmall",
    xsmall: "button-asset-xsmall",
    small: "button-asset-small",
    medium: "button-asset-medium",
    large: "button-asset-large",
    xlarge: "button-asset-xlarge",
    xxlarge: "button-asset-xxlarge",
};

/**
 * Part, not a section. One labeled button in several fills (primary, overlay, blur, player) and idle, pressed or disabled; not a badge or a list row.
 * Place it in a form, at the bottom of a modal, or in a hero. A wide button is still not a section. Do not confuse it with TextBadge or with Cell.
 * Styles: primary, success, secondaryOverlay, secondaryBlur, tertiary, tertiarySubtle, player, playerBlur, lightBlur, lightOverlay, highlight, outline, promo, plate, selected, white, brandOutline. Older codenames still work: kioshi = primary, makoto = secondaryOverlay, hokan and setada = tertiary, esano = tertiarySubtle, iekichi = player, honoto = highlight, ran and etose = outline, toshi = promo, dafu = plate, betane = selected, tefumi = white, eri = brandOutline.
 * Sizes are heights: 24, 32, 40, 46, 48, 56, 64. Codename sizes map to heights: sindel 24, cyrax 32, shinnok/kame/goro/drahmin/brant 40, kenshi 46, kabal/motaro/sybre/pest/ermak 48, sheeva 56, jax 64.
 * Copy one of these:
 * - Primary · 48 — <Button style="primary" size={48} />.
 * - Secondary overlay — <Button style="secondaryOverlay" size={48} />.
 * - Disabled — <Button style="primary" size={48} disabled />.
 * - With icon and dot — <Button style="secondaryOverlay" size={48} iconMode="withIcon" hasBulb />.
 * - Icon only — <Button style="secondaryOverlay" size={48} iconMode="onlyIcon" />.
 * - Loading — <Button style="primary" size={48} iconMode="withLoader" />.
 * - With secondary text — <Button style="primary" size={48} secondaryText="126 минут осталось" label="Продолжить" />.
 * @labels ivi, component
 */
const Button = ({
    label, children, style = "primary", size = 40, state = "idle",
    textAlign = "center", iconMode = "noIcon", hasBulb = false,
    hasBadge = false, badgeValue = 0, secondaryText, icon, onClick,
    disabled = false, fullWidth = false, rounding = "base", paddingX,
    assetSize = "small", leftSide, rightSide, hasLeftSide, hasRightSide,
    assetOnly, hasExtraText, ariaLabel, ariaPressed, href,
}: ButtonProps) => {
    const variant = STYLE_VARIANT[style] ?? "primary";
    const height = SIZE_HEIGHT[size] ?? 48;
    const onlyAsset = assetOnly ?? (iconMode === "onlyIcon" || iconMode === "onlyLoader");
    const isDisabled = disabled || state === "disabled";
    const pressed = !isDisabled && state === "pressed";
    const extraText = !onlyAsset && (hasExtraText ?? Boolean(secondaryText)) && secondaryText;
    const resolvedPadding = paddingX ?? (variant === "tertiary" || variant === "tertiarySubtle" ? "empty" : height === 24 ? "narrow" : "base");
    const dafu = variant === "dafu";
    const dafuLayer = dafu ? (isDisabled ? "opacity-72" : "opacity-72 group-hover:opacity-88") : "";

    const classes = [
        "relative inline-flex max-w-full min-w-0 shrink-0 items-center gap-2 font-sans font-medium no-underline tap-highlight-transparent transition duration-150 motion-reduce:transition-none",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-border-inverse-primary",
        pressed ? PRESSED_SURFACE_CLASS[variant] ?? SURFACE_CLASS[variant] : SURFACE_CLASS[variant],
        DECOR_CLASS[variant],
        isDisabled ? "cursor-not-allowed opacity-48" : `cursor-pointer active:scale-92 ${INTERACTIVE_CLASS[variant]}`,
        pressed ? "scale-92" : "",
        HEIGHT_CLASS[height],
        rounding === "pill" ? "rounded-full" : RADIUS_CLASS[height],
        ALIGN_CLASS[textAlign],
        onlyAsset ? "p-0" : PADDING_CLASS[resolvedPadding],
        onlyAsset ? (fullWidth ? ASSET_ONLY_FULL_WIDTH_CLASS[height] : ASSET_ONLY_WIDTH_CLASS[height]) : fullWidth ? "w-full" : "",
        ASSET_CLASS[assetSize],
        extraText ? "overflow-visible" : "",
    ].join(" ");

    const sideClass = "relative inline-flex min-h-button-asset shrink-0 items-center justify-center";
    const smallBadge = height === 24 || height === 32;

    const renderIcon = () => {
        if (icon) {
            return <span className="flex size-button-asset shrink-0 items-center justify-center button-icon-custom">{icon}</span>;
        }
        return (
            <span className={`flex size-button-asset shrink-0 items-center justify-center *:size-full ${dafuLayer}`} aria-hidden="true">
                <DefaultIcon name="search" size={16} color="currentColor" />
            </span>
        );
    };

    const renderLoader = () => <ButtonLoader />;
    const renderBulb = () => (
        <span className="absolute -top-button-bulb-offset -right-button-bulb-offset size-2.5">
            <span className="block size-full rounded-full bg-button-bulb-color shadow-button-bulb" />
        </span>
    );
    const renderBadge = () => (
        <span
            className={[
                "inline-flex items-center justify-center rounded-full py-0.5 font-medium text-text-base-primary",
                smallBadge ? "px-button-badge-small-x text-micro" : "px-1.5 text-caption",
                variant === "primary" ? "bg-button-badge-kioshi" : "bg-button-badge-secondary",
            ].join(" ")}
        >
            {badgeValue}
        </span>
    );
    const hasLegacyIcon = iconMode === "withIcon" || iconMode === "onlyIcon";
    const loading = iconMode === "withLoader" || iconMode === "onlyLoader";
    const legacyLeft = loading ? renderLoader() : hasLegacyIcon ? renderIcon() : null;
    const leading = hasLeftSide === false ? null : (leftSide ?? legacyLeft);
    const trailing = hasRightSide === false ? null : (rightSide ?? (hasBadge ? renderBadge() : null));
    const loneAsset = leading ?? trailing;

    const buttonContent = (
        <span className={`flex min-w-0 max-w-full items-center gap-2 ${ALIGN_CLASS[textAlign]} ${dafuLayer}`}>
            {onlyAsset ? (
                <span className={sideClass}>
                    {loneAsset}
                    {hasBulb && renderBulb()}
                </span>
            ) : (
                <>
                    {leading != null && (
                        <span className={sideClass}>
                            {leading}
                            {hasBulb && renderBulb()}
                        </span>
                    )}
                    <span className={`flex min-w-0 flex-col justify-center ${TEXT_BLOCK_ALIGN_CLASS[textAlign]} ${dafuLayer}`}>
                        <span className={`block max-w-full truncate ${dafuLayer}`}>{label ?? children}</span>
                        {extraText && (
                            <span className={`block max-w-full truncate text-caption font-medium text-text-base-secondary ${dafu ? "opacity-72" : ""}`}>
                                {extraText}
                            </span>
                        )}
                    </span>
                    {trailing != null && <span className={sideClass}>{trailing}</span>}
                    {!leading && !trailing && hasBulb && <span className={sideClass}>{renderBulb()}</span>}
                </>
            )}
        </span>
    );

    if (href !== undefined) {
        return (
            <a
                className={classes}
                href={isDisabled ? undefined : href}
                aria-label={ariaLabel}
                aria-disabled={isDisabled || undefined}
                tabIndex={isDisabled ? -1 : undefined}
                aria-busy={loading || undefined}
                onClick={(event) => {
                    if (isDisabled) event.preventDefault();
                    else onClick?.();
                }}
            >
                {buttonContent}
            </a>
        );
    }
    return (
        <button
            className={classes}
            type="button"
            onClick={onClick}
            disabled={isDisabled}
            aria-label={ariaLabel}
            aria-pressed={ariaPressed}
            aria-busy={loading || undefined}
        >
            {buttonContent}
        </button>
    );
};

export const buttonMeta = {
    label: { label: 'Text' },
    children: { hidden: true },
    onClick: { hidden: true },
    icon: { hidden: true },
    leftSide: { hidden: true },
    rightSide: { hidden: true },
    hasLeftSide: { hidden: true },
    hasRightSide: { hidden: true },
    hasExtraText: { hidden: true },
    hasBadge: { hidden: true },
    ariaLabel: { hidden: true },
    ariaPressed: { hidden: true },
    secondaryText: { hideable: true },
    badgeValue: { hideable: true },
    href: { hideable: true },
    hasBulb: { hideable: true, label: 'Dot' },
} satisfies PropMeta<ButtonProps>;

export const buttonVariants = [
    { name: 'Primary · 48', element: <Button style="primary" size={48} label="Продолжить" /> },
    { name: 'Secondary overlay', element: <Button style="secondaryOverlay" size={48} label="Продолжить" /> },
    { name: 'Pressed', element: <Button style="primary" size={48} state="pressed" label="Продолжить" /> },
    { name: 'Disabled', element: <Button style="primary" size={48} disabled label="Продолжить" /> },
    { name: 'With icon and dot', element: <Button style="secondaryOverlay" size={48} iconMode="withIcon" hasBulb label="Поиск" /> },
    { name: 'Icon only', element: <Button style="secondaryOverlay" size={48} iconMode="onlyIcon" ariaLabel="Поиск" /> },
    { name: 'Loading', element: <Button style="primary" size={48} iconMode="withLoader" label="Загрузка" /> },
    { name: 'With secondary text', element: <Button style="primary" size={48} secondaryText="126 минут осталось" label="Продолжить" /> },
] satisfies ComponentVariants;

const Preview = () => {
    const [selected, setSelected] = useState(false);
    return (
        <div className="flex flex-col gap-6 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <h3 className="text-body-l font-bold">Toggle · управляемое состояние</h3>
            <Button
                style="secondaryOverlay"
                size={48}
                ariaPressed={selected}
                onClick={() => setSelected((value) => !value)}
                label={selected ? "Выбрано" : "Выбрать"}
            />
            <h3 className="text-body-l font-bold">Кнопки App · обычная / нажатая / недоступная</h3>
            <div className="flex flex-wrap items-center gap-4">
                <span className="w-button-preview-label">primary</span>
                <Button style="primary" size={48} label="Продолжить" />
                <Button style="primary" size={48} state="pressed" label="Продолжить" />
                <Button style="primary" size={48} disabled label="Продолжить" />
            </div>
            <div className="flex flex-wrap items-center gap-4">
                <span className="w-button-preview-label">secondaryOverlay</span>
                <Button style="secondaryOverlay" size={48} label="Продолжить" />
                <Button style="secondaryOverlay" size={48} state="pressed" label="Продолжить" />
                <Button style="secondaryOverlay" size={48} disabled label="Продолжить" />
            </div>
            <div className="flex flex-wrap items-center gap-4">
                <span className="w-button-preview-label">secondaryBlur</span>
                <Button style="secondaryBlur" size={48} label="Продолжить" />
                <Button style="secondaryBlur" size={48} state="pressed" label="Продолжить" />
                <Button style="secondaryBlur" size={48} disabled label="Продолжить" />
            </div>
            <div className="flex flex-wrap items-center gap-4">
                <span className="w-button-preview-label">tertiary</span>
                <Button style="tertiary" size={48} label="Продолжить" />
                <Button style="tertiary" size={48} state="pressed" label="Продолжить" />
                <Button style="tertiary" size={48} disabled label="Продолжить" />
            </div>
            <div className="flex flex-wrap items-center gap-4">
                <span className="w-button-preview-label">tertiarySubtle</span>
                <Button style="tertiarySubtle" size={48} label="Продолжить" />
                <Button style="tertiarySubtle" size={48} state="pressed" label="Продолжить" />
                <Button style="tertiarySubtle" size={48} disabled label="Продолжить" />
            </div>
            <div className="flex flex-wrap items-center gap-4">
                <span className="w-button-preview-label">player</span>
                <Button style="player" size={48} label="Продолжить" />
                <Button style="player" size={48} state="pressed" label="Продолжить" />
                <Button style="player" size={48} disabled label="Продолжить" />
            </div>
            <div className="flex flex-wrap items-center gap-4">
                <span className="w-button-preview-label">playerBlur</span>
                <Button style="playerBlur" size={48} label="Продолжить" />
                <Button style="playerBlur" size={48} state="pressed" label="Продолжить" />
                <Button style="playerBlur" size={48} disabled label="Продолжить" />
            </div>
            <div className="flex flex-wrap items-center gap-4">
                <span className="w-button-preview-label">lightBlur</span>
                <Button style="lightBlur" size={48} label="Продолжить" />
                <Button style="lightBlur" size={48} state="pressed" label="Продолжить" />
                <Button style="lightBlur" size={48} disabled label="Продолжить" />
            </div>
            <div className="flex flex-wrap items-center gap-4">
                <span className="w-button-preview-label">lightOverlay</span>
                <Button style="lightOverlay" size={48} label="Продолжить" />
                <Button style="lightOverlay" size={48} state="pressed" label="Продолжить" />
                <Button style="lightOverlay" size={48} disabled label="Продолжить" />
            </div>
            <h3 className="text-body-l font-bold">Размеры</h3>
            <div className="flex flex-wrap items-center gap-4">
                <Button style="primary" size={24} label="24 px" />
                <Button style="primary" size={32} label="32 px" />
                <Button style="primary" size={40} label="40 px" />
                <Button style="primary" size={48} label="48 px" />
                <Button style="primary" size={56} label="56 px" />
                <Button style="primary" size={64} label="64 px" />
            </div>
            <h3 className="text-body-l font-bold">Компоновка</h3>
            <div className="flex flex-wrap items-center gap-4">
                <Button style="primary" size={48} rounding="pill" label="Продолжить" />
                <Button style="secondaryOverlay" size={48} iconMode="withIcon" label="Поиск" />
                <Button style="secondaryOverlay" size={48} iconMode="onlyIcon" ariaLabel="Поиск" />
                <Button style="primary" size={48} iconMode="withLoader" label="Загрузка" />
                <Button style="primary" size={48} secondaryText="126 минут осталось" label="Продолжить" />
                <Button style="secondaryOverlay" size={48} hasBadge badgeValue={3} label="Загрузки" />
                <Button style="secondaryOverlay" size={48} iconMode="withIcon" hasBulb label="Поиск" />
            </div>
            <div className="flex flex-wrap items-center gap-3">
                <Button style="success" rounding="pill" size={56} label="Нравится" />
                <Button style="success" rounding="pill" size={56} state="pressed" label="Нравится" />
                <Button style="success" rounding="pill" size={56} state="disabled" label="Нравится" />
                <Button style="success" rounding="pill" size={56} iconMode="onlyLoader" ariaLabel="Отправляем оценку" />
            </div>
        </div>
    );
};

export { Button, ButtonLoader, useButtonInteraction };
export { Preview as ButtonPreview };
