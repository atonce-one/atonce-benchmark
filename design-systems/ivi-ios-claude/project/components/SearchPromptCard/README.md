Part, not a section. One search suggestion: a small icon above a two-line prompt, the whole card is the button; not the search screen.
It sits inside SearchPanel. Do not use it as the whole search screen.
Copy one of these:
- With genre icon — <SearchPromptCard title="Лучшие комедии этого года, чтобы посмеяться" leadingView={<GenreIcon name="comedy" size={16} color="currentColor" className="text-icon-base-tertiary" />} />.
- Overlay · flash icon — <SearchPromptCard title="Лёгкий фильм для просмотра на вечер" surface="overlay" leadingView={<OtherIcon name="flash_solid" size={16} color="currentColor" className="text-icon-base-tertiary" />} />.
- Selected — <SearchPromptCard title="Детектив чтоб прям затянул" selected leadingView={<GenreIcon name="detective" size={16} color="currentColor" className="text-icon-base-tertiary" />} />.
- Disabled — <SearchPromptCard title="Недоступная карточка" enabled={false} leadingView={<GenreIcon name="horror" size={16} color="currentColor" className="text-icon-base-tertiary" />} />.
- Without icon — <SearchPromptCard title="Карточка без иконки" surface="overlay" />.

## Use

`window.Ivi.SearchPromptCard`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// With genre icon
(
            <SearchPromptCard
                title="Лучшие комедии этого года, чтобы посмеяться"
                leadingView={<GenreIcon name="comedy" size={16} color="currentColor" className="text-icon-base-tertiary" />}
            />
        )

// Overlay · flash icon
(
            <SearchPromptCard
                title="Лёгкий фильм для просмотра на вечер"
                surface="overlay"
                leadingView={<OtherIcon name="flash_solid" size={16} color="currentColor" className="text-icon-base-tertiary" />}
            />
        )

// Pressed
(
            <SearchPromptCard
                title="Нажатая карточка"
                state="pressed"
                leadingView={<GenreIcon name="comedy" size={16} color="currentColor" className="text-icon-base-tertiary" />}
            />
        )

// Selected
(
            <SearchPromptCard
                title="Детектив чтоб прям затянул"
                selected
                leadingView={<GenreIcon name="detective" size={16} color="currentColor" className="text-icon-base-tertiary" />}
            />
        )

// Disabled
(
            <SearchPromptCard
                title="Недоступная карточка"
                enabled={false}
                leadingView={<GenreIcon name="horror" size={16} color="currentColor" className="text-icon-base-tertiary" />}
            />
        )

// Long text clamped
(
            <SearchPromptCard
                title="Очень длинная поисковая подсказка про приключения и фантастические миры для вечернего просмотра"
                leadingView={<GenreIcon name="fantastic" size={16} color="currentColor" className="text-icon-base-tertiary" />}
            />
        )

// Without icon
<SearchPromptCard title="Карточка без иконки" surface="overlay" />
```

## Props

```ts
type SearchPromptCardSurface = 'elevated' | 'overlay';

type SearchPromptCardState = 'idle' | 'pressed';

type SearchPromptCardProps = {
    title: Multiline;
    leadingView?: ReactNode;
    surface?: SearchPromptCardSurface;
    state?: SearchPromptCardState;
    selected?: boolean;
    enabled?: boolean;
    onClick?: () => void;
    className?: Text;
};

type PreviewPrompt = { title: Text; genre?: ComponentProps<typeof GenreIcon>['name'] };
```
