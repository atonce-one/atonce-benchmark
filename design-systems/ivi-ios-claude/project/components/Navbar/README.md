Section, top of the screen only. Full-width app bar with back, a compact or large title, and the account; not a content shelf.
It may include the status bar. Do not put it in the middle of the page, and do not use it instead of the bottom TabBarApp.
showExtraButton draws nothing until extraButtonText or extraButtonIcon is set. There is no default icon. Text alone is a text button. An icon is drawn only when extraButtonIcon is passed: filter, sort, close, delete, or settings.
surface defaults to transparent. Pass opaque only for a solid page-colored bar.
Styles: default, title. Older codenames still work: qikk = default, trugu = title.
Back and extra button styles: default, muted. Older codenames still work: mox = default, kark = muted.
Copy one of these:
- Back · title · filter — <Navbar showBackButton showTitle showExtraButton extraButtonIcon="filter" />.
- Back with label — <Navbar showBackButton />.
- Muted buttons · icon-only — <Navbar backButtonStyle="muted" showExtraButton extraButtonStyle="muted" extraButtonIcon="sort" />.
- Large page title — <Navbar size="large" style="title" showTitle showBackButton={false} />.
- Large · close right — <Navbar size="large" style="title" showTitle showCloseButton closeButtonPosition="right" />.
- Account — <Navbar showStatusBar account={{title: 'Денис', letter: 'Д', language: 'РУ', unread: true}} />.
- Status bar + title — <Navbar showStatusBar showTitle />.

## Use

`window.Ivi.Navbar`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Back · title · filter
<Navbar showBackButton showTitle title="Настройки" showExtraButton extraButtonIcon="filter" />

// Back with label
<Navbar showBackButton backButtonText="Назад" />

// Kark emphasis · icon-only
<Navbar backButtonStyle="kark" showExtraButton extraButtonStyle="kark" extraButtonIcon="sort" />

// Large page title
<Navbar size="large" style="trugu" showTitle title="Загрузки" showBackButton={false} />

// Large · close right
(
            <Navbar size="large" style="trugu" showTitle title="Профиль" showCloseButton closeButtonPosition="right" />
        )

// Account
<Navbar showStatusBar account={{ title: 'Денис', letter: 'Д', language: 'РУ', unread: true }} />

// Status bar + title
<Navbar showStatusBar showTitle title="Настройки" />
```

## Props

```ts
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

type NavbarStyleName = keyof typeof NAVBAR_STYLE_CODENAME;

type NavbarStyle = NavbarStyleName | NavbarStyleCodename;

type NavbarButtonStyleName = keyof typeof BUTTON_STYLE_CODENAME;

type NavbarButtonStyle = NavbarButtonStyleName | NavbarButtonStyleCodename;
```
