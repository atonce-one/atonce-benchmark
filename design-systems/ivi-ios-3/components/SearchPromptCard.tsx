import { useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { GenreIcon } from './GenreIcon';
import { OtherIcon } from './OtherIcon';
import type { ComponentVariants, Multiline, PropMeta, Text } from './types';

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

// `elevated` and `overlay` are both white 12% in the one dark theme, so only the state picks the fill.
const BACKGROUND_CLASS: Record<SearchPromptCardState, string> = {
    idle: 'bg-surface-base-elevated',
    pressed: 'bg-surface-base-selected',
};

/**
 * Part, not a section. One search suggestion: a small icon above a two-line prompt, the whole card is the button; not the search screen.
 * It sits inside SearchPanel. Do not use it as the whole search screen.
 * Copy one of these:
 * - With genre icon — <SearchPromptCard title="Лучшие комедии этого года, чтобы посмеяться" leadingView={<GenreIcon name="comedy" size={16} color="currentColor" className="text-icon-base-tertiary" />} />.
 * - Overlay · flash icon — <SearchPromptCard title="Лёгкий фильм для просмотра на вечер" surface="overlay" leadingView={<OtherIcon name="flash_solid" size={16} color="currentColor" className="text-icon-base-tertiary" />} />.
 * - Selected — <SearchPromptCard title="Детектив чтоб прям затянул" selected leadingView={<GenreIcon name="detective" size={16} color="currentColor" className="text-icon-base-tertiary" />} />.
 * - Disabled — <SearchPromptCard title="Недоступная карточка" enabled={false} leadingView={<GenreIcon name="horror" size={16} color="currentColor" className="text-icon-base-tertiary" />} />.
 * - Without icon — <SearchPromptCard title="Карточка без иконки" surface="overlay" />.
 * @labels ivi, component
 */
const SearchPromptCard = ({
    title,
    leadingView,
    surface = 'elevated',
    state = 'idle',
    selected = false,
    enabled = true,
    onClick,
    className = '',
}: SearchPromptCardProps) => (
    <button
        type="button"
        disabled={!enabled}
        onClick={onClick}
        aria-pressed={selected}
        data-surface={surface}
        title={title}
        className={[
            'flex h-search-prompt-card-h w-search-prompt-card-w flex-none cursor-pointer flex-col items-start justify-start gap-4 rounded-lg border-0 p-4 text-left font-sans text-body-relaxed font-regular text-text-base-primary-strong backdrop-blur-search-prompt-card',
            BACKGROUND_CLASS[state],
            'hover:enabled:bg-surface-base-selected active:enabled:bg-surface-base-selected aria-pressed:bg-surface-base-selected aria-pressed:inset-ring aria-pressed:inset-ring-border-overlay-primary',
            'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-inverse-primary disabled:cursor-default disabled:opacity-48',
            className,
        ].join(' ')}
    >
        {leadingView && (
            <span className="flex size-4 flex-none items-center justify-center text-icon-base-tertiary *:size-4" aria-hidden="true">
                {leadingView}
            </span>
        )}
        <span className="line-clamp-2 w-full wrap-anywhere">{title}</span>
    </button>
);

export const searchPromptCardMeta = {
    leadingView: { hidden: true },
    onClick: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<SearchPromptCardProps>;

export const searchPromptCardVariants = [
    {
        name: 'With genre icon',
        element: (
            <SearchPromptCard
                title="Лучшие комедии этого года, чтобы посмеяться"
                leadingView={<GenreIcon name="comedy" size={16} color="currentColor" className="text-icon-base-tertiary" />}
            />
        ),
    },
    {
        name: 'Overlay · flash icon',
        element: (
            <SearchPromptCard
                title="Лёгкий фильм для просмотра на вечер"
                surface="overlay"
                leadingView={<OtherIcon name="flash_solid" size={16} color="currentColor" className="text-icon-base-tertiary" />}
            />
        ),
    },
    {
        name: 'Pressed',
        element: (
            <SearchPromptCard
                title="Нажатая карточка"
                state="pressed"
                leadingView={<GenreIcon name="comedy" size={16} color="currentColor" className="text-icon-base-tertiary" />}
            />
        ),
    },
    {
        name: 'Selected',
        element: (
            <SearchPromptCard
                title="Детектив чтоб прям затянул"
                selected
                leadingView={<GenreIcon name="detective" size={16} color="currentColor" className="text-icon-base-tertiary" />}
            />
        ),
    },
    {
        name: 'Disabled',
        element: (
            <SearchPromptCard
                title="Недоступная карточка"
                enabled={false}
                leadingView={<GenreIcon name="horror" size={16} color="currentColor" className="text-icon-base-tertiary" />}
            />
        ),
    },
    {
        name: 'Long text clamped',
        element: (
            <SearchPromptCard
                title="Очень длинная поисковая подсказка про приключения и фантастические миры для вечернего просмотра"
                leadingView={<GenreIcon name="fantastic" size={16} color="currentColor" className="text-icon-base-tertiary" />}
            />
        ),
    },
    { name: 'Without icon', element: <SearchPromptCard title="Карточка без иконки" surface="overlay" /> },
] satisfies ComponentVariants;

type PreviewPrompt = { title: Text; genre?: ComponentProps<typeof GenreIcon>['name'] };

const PREVIEW_PROMPTS: PreviewPrompt[] = [
    { title: 'Лёгкий фильм для просмотра на вечер' },
    { title: 'Лучшие комедии этого года, чтобы посмеяться', genre: 'comedy' },
    { title: 'Детектив чтоб прям затянул', genre: 'detective' },
    { title: 'Триллер, где прям мурашки от сюжета', genre: 'thriller' },
    { title: 'Про фантастику, чтобы прям вау и необычно', genre: 'fantastic' },
    { title: 'Страшное, чтобы мурашки по коже', genre: 'horror' },
    { title: 'Что-то трогательное про любовь', genre: 'melodrama' },
];

const genreIcon = (name: ComponentProps<typeof GenreIcon>['name']) => (
    <GenreIcon name={name} size={16} color="currentColor" className="text-icon-base-tertiary" />
);
const flashIcon = <OtherIcon name="flash_solid" size={16} color="currentColor" className="text-icon-base-tertiary" />;

const Preview = () => {
    const [selected, setSelected] = useState('');
    return (
        <div className="grid gap-6 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <h3 className="m-0 text-body-l font-medium">Все поисковые подсказки · нажмите для выбора</h3>
            <div className="flex flex-wrap gap-4">
                {PREVIEW_PROMPTS.map((item, index) => (
                    <SearchPromptCard
                        key={item.title}
                        title={item.title}
                        leadingView={item.genre ? genreIcon(item.genre) : flashIcon}
                        surface={index < 2 ? 'elevated' : 'overlay'}
                        selected={selected === item.title}
                        onClick={() => setSelected(item.title)}
                    />
                ))}
            </div>
            <h3 className="m-0 text-body-l font-medium">Состояния и длинный текст</h3>
            <div className="flex flex-wrap gap-4">
                <SearchPromptCard title="Обычная карточка" leadingView={flashIcon} />
                <SearchPromptCard title="Нажатая карточка" state="pressed" leadingView={genreIcon('comedy')} />
                <SearchPromptCard title="Выбранная карточка" selected leadingView={genreIcon('detective')} />
                <SearchPromptCard title="Недоступная карточка" enabled={false} leadingView={genreIcon('horror')} />
                <SearchPromptCard
                    title="Очень длинная поисковая подсказка про приключения и фантастические миры для вечернего просмотра"
                    leadingView={genreIcon('fantastic')}
                />
                <SearchPromptCard title="Карточка без иконки" surface="overlay" />
            </div>
        </div>
    );
};

export { SearchPromptCard };
export { Preview as SearchPromptCardPreview };
