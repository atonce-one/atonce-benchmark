import type { ReactNode } from 'react';
import { ArrowIcon } from './ArrowIcon';
import { Avatar } from './Avatar';
import { BlockHeader } from './BlockHeader';
import { Button } from './Button';
import { DefaultIcon } from './DefaultIcon';
import { Section } from './Section';
import { StatusBar } from './StatusBar';
import { SymbolIcon } from './SymbolIcon';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type NavbarSize = 'small' | 'large';
type NavbarStyleCodename = 'qikk' | 'trugu';
type NavbarButtonStyleCodename = 'mox' | 'kark';
type CloseButtonPosition = 'left' | 'right';
type NavbarSurface = 'transparent' | 'opaque';
type NavbarExtraIcon = 'filter' | 'sort' | 'close' | 'delete' | 'settings';

type NavbarAccount = {
    title: Text;
    imageSrc?: ImagePath;
    letter?: Text;
    language?: Text;
    languageImageSrc?: ImagePath;
    unread?: boolean;
    onAccountClick?: () => void;
    onLanguageClick?: () => void;
    onNotificationsClick?: () => void;
};

type NavbarProps = {
    surface?: NavbarSurface;
    account?: NavbarAccount;
    titleSize?: 'page' | 'pageLarge';
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    showStatusBar?: boolean;
    showNavigation?: boolean;
    onBackClick?: () => void;
    onExtraClick?: () => void;
    onCloseClick?: () => void;
    size?: NavbarSize;
    style?: NavbarStyle;
    showBackButton?: boolean;
    backButtonStyle?: NavbarButtonStyle;
    backButtonText?: Text;
    showExtraButton?: boolean;
    extraButtonStyle?: NavbarButtonStyle;
    extraButtonText?: Text;
    extraButtonIcon?: NavbarExtraIcon;
    showTitle?: boolean;
    title?: Text;
    showCloseButton?: boolean;
    closeButtonPosition?: CloseButtonPosition;
    className?: Text;
};

const SURFACE_CLASS: Record<NavbarSurface, string> = {
    opaque: 'bg-surface-base-page',
    transparent: 'bg-transparent',
};

// The account bar is the plate over the page; a status bar composed inside it takes the same surface.
const ACCOUNT_SURFACE_CLASS: Record<NavbarSurface, string> = {
    opaque: 'bg-surface-base-weak-plate **:data-[statusbar=true]:bg-surface-base-weak-plate',
    transparent: 'bg-transparent',
};

const BUTTON_EMPHASIS_CLASS: Record<NavbarButtonStyleCodename, string> = {
    mox: 'text-text-base-primary',
    kark: 'text-text-base-primary opacity-72',
};

const LARGE_LAYOUT_CLASS: Record<CloseButtonPosition, string> = {
    left: 'flex-col items-end gap-2.5 pt-1.5 pr-1.5 pb-6 pl-4',
    right: 'flex-row items-start justify-between gap-2.5 px-4 pt-2.5 pb-6',
};

const EXTRA_LABEL: Record<NavbarExtraIcon, string> = {
    filter: 'Фильтры',
    sort: 'Сортировка',
    close: 'Закрыть',
    delete: 'Удалить',
    settings: 'Настройки',
};

const NAVBAR = 'box-border flex w-full';
const BAR_BUTTON = 'flex shrink-0 cursor-pointer items-center justify-center gap-2 p-4';
const ICON_ONLY = 'h-navbar-row w-10';

const NAVBAR_STYLE_CODENAME = {
    default: 'qikk',
    title: 'trugu',
} as const satisfies Record<string, NavbarStyleCodename>;

type NavbarStyleName = keyof typeof NAVBAR_STYLE_CODENAME;
type NavbarStyle = NavbarStyleName | NavbarStyleCodename;

const toNavbarStyleCodename = (value: NavbarStyle): NavbarStyleCodename =>
    value in NAVBAR_STYLE_CODENAME ? NAVBAR_STYLE_CODENAME[value as NavbarStyleName] : (value as NavbarStyleCodename);

const BUTTON_STYLE_CODENAME = {
    default: 'mox',
    muted: 'kark',
} as const satisfies Record<string, NavbarButtonStyleCodename>;

type NavbarButtonStyleName = keyof typeof BUTTON_STYLE_CODENAME;
type NavbarButtonStyle = NavbarButtonStyleName | NavbarButtonStyleCodename;

const toButtonStyleCodename = (value: NavbarButtonStyle): NavbarButtonStyleCodename =>
    value in BUTTON_STYLE_CODENAME ? BUTTON_STYLE_CODENAME[value as NavbarButtonStyleName] : (value as NavbarButtonStyleCodename);

/**
 * Section, top of the screen only. Full-width app bar with back, a compact or large title, and the account; not a content shelf.
 * It may include the status bar. Do not put it in the middle of the page, and do not use it instead of the bottom TabBarApp.
 * showExtraButton draws nothing until extraButtonText or extraButtonIcon is set. There is no default icon. Text alone is a text button. An icon is drawn only when extraButtonIcon is passed: filter, sort, close, delete, or settings.
 * surface defaults to transparent. Pass opaque only for a solid page-colored bar.
 * Styles: default, title. Older codenames still work: qikk = default, trugu = title.
 * Back and extra button styles: default, muted. Older codenames still work: mox = default, kark = muted.
 * Copy one of these:
 * - Back · title · filter — <Navbar showBackButton showTitle showExtraButton extraButtonIcon="filter" />.
 * - Back with label — <Navbar showBackButton />.
 * - Muted buttons · icon-only — <Navbar backButtonStyle="muted" showExtraButton extraButtonStyle="muted" extraButtonIcon="sort" />.
 * - Large page title — <Navbar size="large" style="title" showTitle showBackButton={false} />.
 * - Large · close right — <Navbar size="large" style="title" showTitle showCloseButton closeButtonPosition="right" />.
 * - Account — <Navbar showStatusBar account={{title: 'Денис', letter: 'Д', language: 'РУ', unread: true}} />.
 * - Status bar + title — <Navbar showStatusBar showTitle />.
 * @labels ivi, section
 */
const Navbar = ({
    surface = 'transparent',
    account,
    titleSize = 'page',
    spacingTop = 0,
    spacingBottom = 6,
    showStatusBar = false,
    showNavigation = true,
    onBackClick,
    onExtraClick,
    onCloseClick,
    size = 'small',
    style: styleProp = 'default',
    showBackButton = true,
    backButtonStyle: backButtonStyleProp = 'default',
    backButtonText = '',
    showExtraButton = false,
    extraButtonStyle: extraButtonStyleProp = 'default',
    extraButtonText = '',
    extraButtonIcon,
    showTitle = false,
    title = '',
    showCloseButton = false,
    closeButtonPosition = 'left',
    className = '',
}: NavbarProps) => {
    const backButtonStyle = toButtonStyleCodename(backButtonStyleProp);
    const extraButtonStyle = toButtonStyleCodename(extraButtonStyleProp);
    const style = toNavbarStyleCodename(styleProp);
    const surfaceClass = SURFACE_CLASS[surface];
    const isLarge = size === 'large' && style === 'trugu';

    const renderExtraIcon = () => {
        switch (extraButtonIcon) {
            case 'sort':
                return <DefaultIcon name="sort" size={20} className="shrink-0" />;
            case 'close':
                return <SymbolIcon name="close" size={20} className="shrink-0" />;
            case 'delete':
                return <DefaultIcon name="delete" size={20} className="shrink-0" />;
            case 'settings':
                return <DefaultIcon name="settings" size={20} className="shrink-0" />;
            case 'filter':
                return <DefaultIcon name="filter" size={20} className="shrink-0" />;
            default:
                return null;
        }
    };

    const renderFrame = (navigation: ReactNode) =>
        showStatusBar ? (
            <div className={`flex w-full flex-col ${surfaceClass}`}>
                <StatusBar surface={surface} />
                {navigation}
            </div>
        ) : (
            navigation
        );

    if (!showNavigation) return showStatusBar ? <StatusBar surface={surface} /> : null;

    if (account) {
        return (
            <div className={`box-border w-full rounded-b-lg text-text-base-primary ${ACCOUNT_SURFACE_CLASS[surface]} ${className}`}>
                {showStatusBar && <StatusBar surface={surface} />}
                <div className="flex min-h-navbar-row items-center justify-between gap-2 pr-3 pl-4">
                    <button
                        type="button"
                        className="flex min-h-11 min-w-0 cursor-pointer items-center gap-4 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-base-primary *:last:-ml-2.5 *:last:shrink-0"
                        onClick={account.onAccountClick}
                        aria-label={`Выбрать аккаунт: ${account.title}`}
                    >
                        <Avatar
                            size="snowey"
                            imageSrc={account.imageSrc}
                            letter={account.letter || account.title.slice(0, 1)}
                            fallbackImageSrc=""
                            alt=""
                        />
                        <span className="min-w-0 truncate font-sans text-body-l font-bold">{account.title}</span>
                        <ArrowIcon name="down" size={12} color="currentColor" className="text-text-base-secondary" />
                    </button>
                    <div className="flex shrink-0 items-center">
                        {account.language && (
                            <Button
                                style="tertiary"
                                size={48}
                                paddingX="narrow"
                                iconMode={account.languageImageSrc ? 'withIcon' : 'noIcon'}
                                icon={
                                    account.languageImageSrc ? (
                                        <Avatar size="lugano" imageSrc={account.languageImageSrc} fallbackImageSrc="" alt="" />
                                    ) : undefined
                                }
                                ariaLabel={`Язык: ${account.language}`}
                                onClick={account.onLanguageClick}
                                label={account.language}
                            />
                        )}
                        <Button
                            style="tertiary"
                            size={48}
                            iconMode="onlyIcon"
                            paddingX="base"
                            hasBulb={account.unread}
                            icon={<DefaultIcon name="pull" size={20} color="currentColor" className="text-text-base-secondary" />}
                            ariaLabel={account.unread ? 'Уведомления: есть непрочитанные' : 'Уведомления'}
                            onClick={account.onNotificationsClick}
                        />
                    </div>
                </div>
            </div>
        );
    }

    if (isLarge) {
        if (!showCloseButton) {
            return renderFrame(
                <div className={`${NAVBAR} flex-col items-start ${surfaceClass} ${className}`}>
                    <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="None" className="box-border w-full">
                        {showTitle && title && <BlockHeader header={title} size={titleSize} />}
                    </Section>
                </div>,
            );
        }

        const isCloseRight = closeButtonPosition === 'right';
        return renderFrame(
            <div className={`${NAVBAR} ${LARGE_LAYOUT_CLASS[closeButtonPosition]} ${surfaceClass} ${className}`}>
                {!isCloseRight && (
                    <button
                        type="button"
                        aria-label="Закрыть"
                        onClick={onCloseClick}
                        className="flex size-11 shrink-0 cursor-pointer items-center justify-start self-start text-icon-base-primary opacity-72"
                    >
                        <SymbolIcon name="close" size={20} />
                    </button>
                )}
                {showTitle && title && (
                    <div className={`flex w-full flex-col items-start ${isCloseRight ? 'flex-1' : ''}`}>
                        <BlockHeader header={title} size={titleSize} />
                    </div>
                )}
                {isCloseRight && (
                    <button
                        type="button"
                        aria-label="Закрыть"
                        onClick={onCloseClick}
                        className="flex size-11 shrink-0 cursor-pointer items-center justify-center opacity-72"
                    >
                        <SymbolIcon name="close" size={20} />
                    </button>
                )}
            </div>,
        );
    }

    // Both slots always render and share the free space, so the title stays centred whichever buttons are on.
    return renderFrame(
        <div className={`${NAVBAR} min-h-navbar-row flex-col items-start ${surfaceClass} ${className}`}>
            <div className="flex min-h-navbar-row w-full items-center justify-between">
                <div className="flex min-w-max flex-1 items-center justify-start">
                    {showBackButton && (
                        <button
                            type="button"
                            aria-label={backButtonText || 'Назад'}
                            onClick={onBackClick}
                            className={`${BAR_BUTTON} ${BUTTON_EMPHASIS_CLASS[backButtonStyle]} ${backButtonText ? '' : ICON_ONLY}`}
                        >
                            <ArrowIcon name="left" size={20} className="shrink-0 -scale-x-100" />
                            {backButtonText && (
                                <span className="text-center font-sans text-body font-medium whitespace-nowrap">{backButtonText}</span>
                            )}
                        </button>
                    )}
                </div>

                {showTitle && title && (
                    <div className="relative h-6 min-h-px min-w-px flex-initial">
                        <span className="block truncate text-center font-sans text-subtitle font-bold text-text-base-primary ordinal">
                            {title}
                        </span>
                    </div>
                )}

                <div className="flex min-w-max flex-1 items-center justify-end">
                    {showExtraButton && (extraButtonText || extraButtonIcon) && (
                        <button
                            type="button"
                            aria-label={extraButtonText || (extraButtonIcon ? EXTRA_LABEL[extraButtonIcon] : undefined)}
                            onClick={onExtraClick}
                            className={`${BAR_BUTTON} ${BUTTON_EMPHASIS_CLASS[extraButtonStyle]} ${extraButtonText ? '' : ICON_ONLY}`}
                        >
                            {extraButtonIcon && renderExtraIcon()}
                            {extraButtonText && (
                                <span className="text-center font-sans text-body font-medium whitespace-nowrap">{extraButtonText}</span>
                            )}
                        </button>
                    )}
                </div>
            </div>
        </div>,
    );
};

export const navbarMeta = {
    onBackClick: { hidden: true },
    onExtraClick: { hidden: true },
    onCloseClick: { hidden: true },
    className: { hidden: true },
    showBackButton: { hidden: true },
    showExtraButton: { hidden: true },
    showTitle: { hidden: true },
    showCloseButton: { hidden: true },
    showStatusBar: { hidden: true },
    showNavigation: { hidden: true },
    title: { hideable: true },
    account: { hideable: true },
    backButtonText: { hideable: true },
    extraButtonText: { hideable: true },
} satisfies PropMeta<NavbarProps>;

export const navbarVariants = [
    {
        name: 'Back · title · filter',
        element: <Navbar showBackButton showTitle title="Настройки" showExtraButton extraButtonIcon="filter" />,
    },
    { name: 'Back with label', element: <Navbar showBackButton backButtonText="Назад" /> },
    {
        name: 'Kark emphasis · icon-only',
        element: <Navbar backButtonStyle="kark" showExtraButton extraButtonStyle="kark" extraButtonIcon="sort" />,
    },
    {
        name: 'Large page title',
        element: <Navbar size="large" style="trugu" showTitle title="Загрузки" showBackButton={false} />,
    },
    {
        name: 'Large · close right',
        element: (
            <Navbar size="large" style="trugu" showTitle title="Профиль" showCloseButton closeButtonPosition="right" />
        ),
    },
    {
        name: 'Account',
        element: <Navbar showStatusBar account={{ title: 'Денис', letter: 'Д', language: 'РУ', unread: true }} />,
    },
    { name: 'Status bar + title', element: <Navbar showStatusBar showTitle title="Настройки" /> },
] satisfies ComponentVariants;

const PreviewCell = ({ label, children }: { label: Text; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="font-sans text-callout leading-navbar-preview-label font-medium text-text-base-secondary">{label}</span>
        {children}
    </div>
);

const PREVIEW_PAGE_TITLES = [
    { title: 'Загрузки', spacingTop: 0 },
    { title: 'Фильтры', spacingTop: 0 },
    { title: 'Моё', spacingTop: 4 },
    { title: 'Подписки', spacingTop: 0 },
];

const Preview = () => (
    <div data-statusbar-preview className="flex flex-col gap-8 bg-surface-base-plate p-6">
        <PreviewCell label="Transparent · status + back / title / account">
            <div className="overflow-hidden rounded-lg bg-preview-artwork">
                <Navbar showStatusBar surface="transparent" />
                <Navbar showStatusBar surface="transparent" showTitle title="Подписка Иви" showExtraButton extraButtonIcon="close" />
                <Navbar showStatusBar surface="transparent" account={{ title: 'Денис', letter: 'Д', language: 'РУ', unread: true }} />
                <Navbar surface="transparent" size="large" style="trugu" showTitle title="Мой Иви" showCloseButton />
            </div>
        </PreviewCell>
        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-navbar-preview-label font-medium text-text-base-secondary">Account · с языком / без языка / длинное имя</span>
            <Navbar
                showStatusBar
                account={{
                    title: 'Денис',
                    letter: 'Д',
                    language: 'РУ',
                    languageImageSrc: '/asset-manager/ivi/ios/files/flags/flag_rus.svg',
                    unread: true,
                }}
            />
            <Navbar account={{ title: 'Анна', letter: 'А' }} />
            <Navbar account={{ title: 'Очень длинное имя пользователя', letter: 'Д', language: 'РУ', unread: true }} />
            <span className="font-sans text-callout leading-navbar-preview-label font-medium text-text-base-secondary">Large · pageLarge · 32/36</span>
            <Navbar size="large" style="trugu" titleSize="pageLarge" showTitle title="Настройки" showBackButton={false} />
        </div>
        <PreviewCell label="Small · back button">
            <Navbar showBackButton backButtonText="Назад" />
        </PreviewCell>
        <PreviewCell label="Small · title + extra button">
            <Navbar showBackButton showTitle title="Настройки" showExtraButton extraButtonIcon="filter" />
        </PreviewCell>
        <PreviewCell label="Small · title, no extra button">
            <Navbar showBackButton showTitle title="Настройки" />
        </PreviewCell>
        <PreviewCell label="Small · title, no back button">
            <Navbar showBackButton={false} showTitle title="Настройки" showExtraButton extraButtonIcon="filter" />
        </PreviewCell>
        <PreviewCell label="Small · title only">
            <Navbar showBackButton={false} showTitle title="Настройки" />
        </PreviewCell>
        <PreviewCell label="Small · kark emphasis, icon-only">
            <Navbar showBackButton backButtonStyle="kark" showExtraButton extraButtonStyle="kark" extraButtonIcon="sort" />
        </PreviewCell>
        {PREVIEW_PAGE_TITLES.map((item) => (
            <PreviewCell key={item.title} label={`Large · ${item.title} · page title`}>
                <Navbar size="large" style="trugu" showTitle title={item.title} showBackButton={false} spacingTop={item.spacingTop} />
            </PreviewCell>
        ))}
        <PreviewCell label="Large · long title, custom spacing">
            <Navbar
                size="large"
                style="trugu"
                showTitle
                title="Поставьте подписку на паузу вместо отмены"
                showBackButton={false}
                spacingTop={2}
                spacingBottom={3}
            />
        </PreviewCell>
        <PreviewCell label="Status bar + navigation">
            <Navbar showStatusBar showTitle title="Настройки" />
        </PreviewCell>
        <PreviewCell label="Status bar only">
            <Navbar showStatusBar showNavigation={false} />
        </PreviewCell>
        <PreviewCell label="Large (trugu) · close left">
            <Navbar size="large" style="trugu" showTitle title="Мой Иви" showCloseButton closeButtonPosition="left" />
        </PreviewCell>
        <PreviewCell label="Large (trugu) · close right">
            <Navbar size="large" style="trugu" showTitle title="Профиль" showCloseButton closeButtonPosition="right" />
        </PreviewCell>
    </div>
);

export type { NavbarProps };
export { Navbar };
export { Preview as NavbarPreview };
