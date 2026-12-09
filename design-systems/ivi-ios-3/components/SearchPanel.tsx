import { useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { BlockHeader } from './BlockHeader';
import { Button } from './Button';
import { DefaultIcon } from './DefaultIcon';
import { GenreIcon } from './GenreIcon';
import { Input } from './Input';
import { OtherIcon } from './OtherIcon';
import { SearchPromptCard } from './SearchPromptCard';
import { Section } from './Section';
import type { Color, ComponentVariants, ImagePath, Multiline, PropMeta, Range, Text } from './types';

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

// The content column repeats the section gap between the intro and the search field.
const GAP_CLASS: Record<SearchPanelGap, string> = {
    None: 'gap-0',
    Joined: 'gap-0.5',
    Tight: 'gap-2',
    Small: 'gap-3',
    Medium: 'gap-4',
    Wide: 'gap-5',
};

// Viewport placement fills the screen below the chrome and pins the content to the bottom.
const ROOT_PLACEMENT_CLASS: Record<SearchPanelImagePlacement, string> = {
    section: '',
    viewport: 'flex min-h-search-panel-viewport flex-col *:flex-1 *:min-w-0 *:justify-end',
};

const BACKDROP_PLACEMENT_CLASS: Record<SearchPanelImagePlacement, string> = {
    section: 'absolute inset-0',
    viewport: 'fixed inset-x-0 top-0 h-dvh',
};

const DEFAULT_PROMPTS: SearchPanelItem[] = [
    { id: 'evening', title: 'Лёгкий фильм для просмотра на вечер' },
    { id: 'comedy', title: 'Лучшие комедии этого года, чтобы посмеяться', genre: 'comedy' },
    { id: 'detective', title: 'Детектив чтоб прям затянул', genre: 'detective', surface: 'overlay' },
    { id: 'thriller', title: 'Триллер, где прям мурашки от сюжета', genre: 'thriller', surface: 'overlay' },
    { id: 'fantastic', title: 'Про фантастику, чтобы прям вау и необычно', genre: 'fantastic', surface: 'overlay' },
    { id: 'horror', title: 'Страшное, чтобы мурашки по коже', genre: 'horror', surface: 'overlay' },
    { id: 'melodrama', title: 'Что-то трогательное про любовь', genre: 'melodrama', surface: 'overlay' },
];

/**
 * Section. The search intro: prompt cards and a search field, a prompt fills the field; not one suggestion card.
 * Tapping a prompt fills the field. Do not replace the panel with one SearchPromptCard.
 * Copy one of these:
 * - With artwork — <SearchPanel imageSrc="/asset-manager/ivi/ios/files/images/search-background.jpeg" />.
 * - Filled query — <SearchPanel defaultValue="Детектив чтоб прям затянул" />.
 * - Loading — <SearchPanel defaultValue="Лёгкий фильм на вечер" inProgress />.
 * - Error — <SearchPanel defaultValue="Комедия" error="Не удалось выполнить поиск. Попробуйте ещё раз." />.
 * - Field only — <SearchPanel showIntro={false} items={[]} />.
 * - Disabled — <SearchPanel enabled={false} />.
 * @labels ivi, section
 */
const SearchPanel = ({
    title = 'Поиск стал умнее',
    subtitle = 'Ищи как всегда или просто напиши,\nчто хочется посмотреть — и мы найдём',
    items,
    value,
    defaultValue = '',
    onChange,
    onSearch,
    onMenuClick,
    placeholder = 'Пиши, как хочешь',
    enabled = true,
    inProgress = false,
    error,
    showIntro = true,
    imageSrc,
    imagePlacement = 'section',
    spacingTop = 0,
    spacingBottom = 4,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Medium',
    className = '',
    ariaLabelledBy,
}: SearchPanelProps) => {
    const [localValue, setLocalValue] = useState(defaultValue);
    const inputId = useId();
    const formRef = useRef<HTMLFormElement>(null);
    const query = value !== undefined ? value : localValue;
    const prompts = items ?? DEFAULT_PROMPTS;
    const updateQuery = (next: string) => {
        if (!enabled || inProgress) return;
        if (value === undefined) setLocalValue(next);
        onChange?.(next);
    };
    const choosePrompt = (next: string) => {
        updateQuery(next);
        formRef.current?.querySelector('input')?.focus();
    };

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            ariaLabelledBy={ariaLabelledBy}
            className={`relative isolate font-sans text-text-base-primary ${ROOT_PLACEMENT_CLASS[imagePlacement]} ${className}`}
        >
            {imageSrc && (
                <div
                    className={`pointer-events-none -z-1 overflow-hidden bg-surface-base-page ${BACKDROP_PLACEMENT_CLASS[imagePlacement]}`}
                    aria-hidden="true"
                >
                    <img
                        loading="eager"
                        decoding="async"
                        src={imageSrc}
                        alt=""
                        className="block size-full max-w-none object-cover object-top"
                    />
                </div>
            )}
            <div className={`relative flex min-w-0 flex-col ${GAP_CLASS[gap]}`}>
                {(showIntro || prompts.length > 0) && (
                    <div className="flex min-w-0 flex-col gap-6">
                        {showIntro && (
                            <div className="flex w-search-panel-heading max-w-full flex-col gap-2">
                                <BlockHeader header={title} size="page" composition="tebhat" />
                                {subtitle && (
                                    <p className="m-0 whitespace-pre-line text-body font-regular text-text-base-tertiary wrap-anywhere">
                                        {subtitle}
                                    </p>
                                )}
                            </div>
                        )}
                        {prompts.length > 0 && (
                            <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                                <div
                                    className="flex snap-x snap-proximity scroll-px-4 items-stretch gap-2 overflow-x-auto overscroll-x-contain px-4 scrollbar-none *:snap-start"
                                    role="group"
                                    aria-label="Подсказки для поиска"
                                >
                                    {prompts.map((item) => (
                                        <SearchPromptCard
                                            key={item.id}
                                            title={item.title}
                                            leadingView={
                                                item.leadingView ??
                                                (item.genre ? (
                                                    <GenreIcon name={item.genre} size={16} color="currentColor" className="text-icon-base-tertiary" />
                                                ) : (
                                                    <OtherIcon name="flash_solid" size={16} color="currentColor" className="text-icon-base-tertiary" />
                                                ))
                                            }
                                            surface={item.surface}
                                            enabled={enabled && !inProgress && item.enabled !== false}
                                            selected={query === item.title}
                                            onClick={() => choosePrompt(item.title)}
                                        />
                                    ))}
                                </div>
                            </Section>
                        )}
                    </div>
                )}
                <Section sidePadding="None" spacingTop={0} spacingBottom={0} gap={gap}>
                    <form
                        ref={formRef}
                        className="m-0 flex w-full items-start gap-2 *:first:min-w-0 *:first:flex-1 *:last:flex-none *:last:basis-12"
                        role="search"
                        aria-label="Поиск фильмов и сериалов"
                        onSubmit={(event) => {
                            event.preventDefault();
                            if (enabled && !inProgress && query.trim()) onSearch?.(query.trim());
                        }}
                    >
                        <Input
                            rounding="pill"
                            floatingLabel={false}
                            type="search"
                            value={query}
                            onChange={updateQuery}
                            placeholder={placeholder}
                            disabled={!enabled}
                            readOnly={inProgress}
                            reaction={error ? 'error' : 'normal'}
                            caption={error}
                            hasCaption={Boolean(error)}
                            hasRightSide={inProgress}
                            rightSideType={inProgress ? 'loader' : 'icon'}
                            ariaLabel="Поиск"
                            inputProps={{ id: inputId, autoComplete: 'off', enterKeyHint: 'search' }}
                        />
                        <Button
                            style="lightBlur"
                            size={48}
                            rounding="pill"
                            paddingX="empty"
                            assetOnly
                            assetSize="small"
                            ariaLabel="Каталог поиска"
                            disabled={!enabled || inProgress}
                            onClick={onMenuClick}
                            leftSide={<DefaultIcon name="menu" size={16} color="currentColor" className="text-text-base-secondary" />}
                        />
                    </form>
                </Section>
            </div>
        </Section>
    );
};

export const searchPanelMeta = {
    subtitle: { hideable: true },
    items: { label: 'Prompts' },
    value: { hidden: true },
    defaultValue: { hideable: true, label: 'Query' },
    onChange: { hidden: true },
    onSearch: { hidden: true },
    onMenuClick: { hidden: true },
    error: { hideable: true },
    showIntro: { hidden: true },
    imageSrc: { hideable: true, label: 'Artwork' },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<SearchPanelProps>;

export const searchPanelVariants = [
    {
        name: 'With artwork',
        element: <SearchPanel imageSrc="/asset-manager/ivi/ios/files/images/search-background.jpeg" />,
    },
    { name: 'Filled query', element: <SearchPanel defaultValue="Детектив чтоб прям затянул" /> },
    { name: 'Loading', element: <SearchPanel defaultValue="Лёгкий фильм на вечер" inProgress /> },
    {
        name: 'Error',
        element: <SearchPanel defaultValue="Комедия" error="Не удалось выполнить поиск. Попробуйте ещё раз." />,
    },
    { name: 'Field only', element: <SearchPanel showIntro={false} items={[]} /> },
    { name: 'Disabled', element: <SearchPanel enabled={false} /> },
] satisfies ComponentVariants;

const PreviewLabel = ({ children }: { children: ReactNode }) => (
    <p className="m-0 text-body font-medium text-text-base-secondary">{children}</p>
);

const STAGE_CLASS = 'min-w-0 max-w-full overflow-hidden rounded-lg bg-surface-base-page pt-6';

const Preview = () => {
    const [query, setQuery] = useState('');
    const [action, setAction] = useState('');
    return (
        <div className="grid gap-6 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <PreviewLabel>Макет · 7 подсказок · ввод и выбор карточек</PreviewLabel>
            <div className={`w-search-panel-preview ${STAGE_CLASS}`}>
                <SearchPanel
                    value={query}
                    onChange={setQuery}
                    onSearch={(text) => setAction(`Поисковый запрос: ${text}`)}
                    onMenuClick={() => setAction('Нажата кнопка каталога')}
                    imageSrc="/asset-manager/ivi/ios/files/images/search-background.jpeg"
                />
            </div>
            <p role="status" className="m-0 text-body font-medium text-text-base-secondary">
                {action || 'Выберите карточку или введите запрос'}
            </p>
            <PreviewLabel>Заполненное поле · узкий экран 320px</PreviewLabel>
            <div className={`w-search-panel-preview-narrow ${STAGE_CLASS}`}>
                <SearchPanel defaultValue="Детектив чтоб прям затянул" />
            </div>
            <PreviewLabel>Загрузка</PreviewLabel>
            <div className={`w-search-panel-preview ${STAGE_CLASS}`}>
                <SearchPanel defaultValue="Лёгкий фильм на вечер" inProgress />
            </div>
            <PreviewLabel>Ошибка</PreviewLabel>
            <div className={`w-search-panel-preview ${STAGE_CLASS}`}>
                <SearchPanel defaultValue="Комедия" error="Не удалось выполнить поиск. Попробуйте ещё раз." />
            </div>
            <PreviewLabel>Без подсказок и заголовка</PreviewLabel>
            <div className={`w-search-panel-preview ${STAGE_CLASS}`}>
                <SearchPanel showIntro={false} items={[]} />
            </div>
            <PreviewLabel>Недоступный поиск</PreviewLabel>
            <div className={`w-search-panel-preview ${STAGE_CLASS}`}>
                <SearchPanel enabled={false} />
            </div>
        </div>
    );
};

export { SearchPanel };
export { Preview as SearchPanelPreview };
