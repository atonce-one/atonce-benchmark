Section, last on the page (profile). A full-width coloured sign-out button; not a stack of menu tiles.
The bottom of the profile. Do not put it in the middle, and do not use it instead of ProfileMenu.
Copy one of these:
- Sign out — <ProfileFooter />.
- Delete account — <ProfileFooter spacingTop={4} spacingBottom={4} />.

## Use

`window.Ivi.ProfileFooter`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Sign out
<ProfileFooter />

// Russian copy
<ProfileFooter label="Выйти" />

// Delete account
<ProfileFooter label="Удалить аккаунт" spacingTop={4} spacingBottom={4} />
```

## Props

```ts
type ProfileFooterProps = {
    label?: Text;
    iconSrc?: ImagePath;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
```
