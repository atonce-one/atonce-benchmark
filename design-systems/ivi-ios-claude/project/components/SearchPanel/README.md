Section. The search intro: prompt cards and a search field, a prompt fills the field; not one suggestion card.
Tapping a prompt fills the field. Do not replace the panel with one SearchPromptCard.
Copy one of these:
- With artwork — <SearchPanel imageSrc="/asset-manager/ivi/ios/files/images/search-background.jpeg" />.
- Filled query — <SearchPanel defaultValue="Детектив чтоб прям затянул" />.
- Loading — <SearchPanel defaultValue="Лёгкий фильм на вечер" inProgress />.
- Error — <SearchPanel defaultValue="Комедия" error="Не удалось выполнить поиск. Попробуйте ещё раз." />.
- Field only — <SearchPanel showIntro={false} items={[]} />.
- Disabled — <SearchPanel enabled={false} />.

## Use

`window.Ivi.SearchPanel`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// With artwork
<SearchPanel imageSrc="/asset-manager/ivi/ios/files/images/search-background.jpeg" />

// Filled query
<SearchPanel defaultValue="Детектив чтоб прям затянул" />

// Loading
<SearchPanel defaultValue="Лёгкий фильм на вечер" inProgress />

// Error
<SearchPanel defaultValue="Комедия" error="Не удалось выполнить поиск. Попробуйте ещё раз." />

// Field only
<SearchPanel showIntro={false} items={[]} />

// Disabled
<SearchPanel enabled={false} />
```

## Props

```ts
type SearchPanelGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';

type SearchPanelImagePlacement = 'section' | 'viewport';

type SearchPanelItem = {
    id: Text;
    title: Text;
    genre?: ComponentProps<typeof GenreIcon>['name'];
    leadingView?: ReactNode;
    surface?: 'elevated' | 'overlay';
    enabled?: boolean;
};

type SearchPanelProps = {
    title?: Text;
    subtitle?: Multiline;
    items?: SearchPanelItem[];
    value?: Text;
    defaultValue?: Text;
    onChange?: (value: string) => void;
    onSearch?: (value: string) => void;
    onMenuClick?: () => void;
    placeholder?: Text;
    enabled?: boolean;
    inProgress?: boolean;
    error?: Text;
    showIntro?: boolean;
    imageSrc?: ImagePath;
    imagePlacement?: SearchPanelImagePlacement;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    backgroundColor?: Color;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    gap?: SearchPanelGap;
    className?: Text;
    ariaLabelledBy?: Text;
};
```
