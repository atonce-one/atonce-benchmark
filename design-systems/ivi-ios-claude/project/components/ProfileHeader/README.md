Section. The profile hero: icon buttons around the avatar, the name with balance, and a switch-account button; not the top app bar.
The profile identity block. Do not confuse it with Navbar.
Copy one of these:
- Default — <ProfileHeader />.

## Use

`window.Ivi.ProfileHeader`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Default
<ProfileHeader />

// Russian copy
<ProfileHeader name="Андрей" balance="Баланс 308 ₽" switchLabel="Сменить аккаунт" />

// Long name
<ProfileHeader name="Константин Константинопольский" balance="Баланс 1 250 ₽" switchLabel="Сменить аккаунт" />
```

## Props

```ts
type ProfileHeaderProps = {
    name?: Text;
    balance?: Text;
    avatarSrc?: ImagePath;
    settingsIconSrc?: ImagePath;
    pullIconSrc?: ImagePath;
    editIconSrc?: ImagePath;
    switchIconSrc?: ImagePath;
    switchLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    onSettingsClick?: () => void;
    onNotificationsClick?: () => void;
    onEditClick?: () => void;
    onSwitchAccount?: () => void;
};
```
