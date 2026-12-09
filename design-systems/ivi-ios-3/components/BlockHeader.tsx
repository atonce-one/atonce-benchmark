import type { ReactNode } from 'react';
import { ArrowIcon } from './ArrowIcon';
import type { ComponentVariants, ImagePath, Multiline, PropMeta, Text } from './types';

type BlockHeaderSizeCodename =
    | 'elkas'
    | 'zylros'
    | 'barros'
    | 'komus'
    | 'barxiron'
    | 'sylnan'
    | 'sarben'
    | 'sarbenSmall'
    | 'elsys'
    | 'prinys'
    | 'ferko'
    | 'ferkoSmall'
    | 'page'
    | 'pageLarge'
    | 'section'
    | 'group';

type BlockHeaderCompositionCodename = 'tebhat' | 'chep' | 'chepWhite' | 'nigbo' | 'ullaz' | 'zel' | 'apken' | 'vaal';

type BlockHeaderArrowMode = 'none' | 'outsideTitle' | 'insideTitle';

type BlockHeaderArrowDirection = 'right' | 'down';

type BlockHeaderProps = {
    header: Text;
    subheader?: Multiline;
    title?: Text;
    size?: BlockHeaderSize;
    composition?: BlockHeaderComposition;
    arrowMode?: BlockHeaderArrowMode;
    arrowDirection?: BlockHeaderArrowDirection;
    fullWidth?: boolean;
    thumbnail?: ImagePath;
    topBadge?: ImagePath;
    favoriteIcon?: boolean;
    className?: Text;
    onClick?: () => void;
};

type BlockHeaderSlots = {
    header: string;
    headerH1: string;
    subheader: string;
    subheaderWhite: string;
    title: string;
    arrow: string;
    thumbnail: string;
    topBadge: string;
};

// Single-line texts clamp to two lines on phones and one line from the tablet breakpoint.
const CLAMP = 'line-clamp-2 whitespace-normal text-ellipsis tablet:line-clamp-1 tablet:whitespace-nowrap';
const PRIMARY = 'text-blockheader-text-primary';
const SECONDARY = 'text-blockheader-text-secondary font-regular';
const WRAP = 'whitespace-normal overflow-visible';
const SUBHEADER_WHITE = `${SECONDARY} text-body ${WRAP}`;

const SLOTS: Record<BlockHeaderSizeCodename, BlockHeaderSlots> = {
    elkas: {
        header: `${PRIMARY} ${CLAMP} text-subtitle font-medium`,
        headerH1: '',
        subheader: `${SECONDARY} ${CLAMP} text-caption`,
        subheaderWhite: SUBHEADER_WHITE,
        title: `${SECONDARY} ${CLAMP} text-caption`,
        arrow: 'h-6',
        thumbnail: 'size-11',
        topBadge: 'h-5',
    },
    zylros: {
        header: `${PRIMARY} ${CLAMP} text-title-s font-bold`,
        headerH1: '',
        subheader: `${SECONDARY} ${CLAMP} text-body`,
        subheaderWhite: SUBHEADER_WHITE,
        title: `${SECONDARY} ${CLAMP} text-body`,
        arrow: 'h-7',
        thumbnail: 'size-block-header-thumbnail-l',
        topBadge: 'h-5',
    },
    barros: {
        header: `${PRIMARY} ${CLAMP} text-body-l font-medium`,
        headerH1: '',
        subheader: `${SECONDARY} ${CLAMP} text-caption`,
        subheaderWhite: SUBHEADER_WHITE,
        title: `${SECONDARY} ${CLAMP} text-caption`,
        arrow: 'h-block-header-arrow-body-l',
        thumbnail: 'size-11',
        topBadge: 'h-5',
    },
    komus: {
        header: `${PRIMARY} ${CLAMP} text-subtitle font-medium`,
        headerH1: '',
        subheader: `${SECONDARY} ${CLAMP} text-caption`,
        subheaderWhite: SUBHEADER_WHITE,
        title: `${SECONDARY} ${CLAMP} text-caption`,
        arrow: 'h-6',
        thumbnail: 'size-11',
        topBadge: 'h-5',
    },
    barxiron: {
        header: `${PRIMARY} ${CLAMP} text-title-s font-bold`,
        headerH1: '',
        subheader: `${SECONDARY} ${CLAMP}`,
        subheaderWhite: SUBHEADER_WHITE,
        title: `${SECONDARY} ${CLAMP}`,
        arrow: 'h-6',
        thumbnail: 'size-11',
        topBadge: 'h-6',
    },
    sylnan: {
        header: `${PRIMARY} ${CLAMP} text-subtitle font-bold`,
        headerH1: '',
        subheader: `${SECONDARY} ${CLAMP}`,
        subheaderWhite: SUBHEADER_WHITE,
        title: `${SECONDARY} ${CLAMP}`,
        arrow: 'h-6',
        thumbnail: 'size-11',
        topBadge: 'h-5',
    },
    sarben: {
        header: `${PRIMARY} ${CLAMP} text-title-s font-medium`,
        headerH1: '',
        subheader: `${SECONDARY} ${CLAMP}`,
        subheaderWhite: SUBHEADER_WHITE,
        title: `${SECONDARY} ${CLAMP}`,
        arrow: 'h-6',
        thumbnail: 'size-11',
        topBadge: 'h-5',
    },
    sarbenSmall: {
        header: `${PRIMARY} ${CLAMP} text-subtitle font-medium`,
        headerH1: '',
        subheader: `${SECONDARY} ${CLAMP}`,
        subheaderWhite: SUBHEADER_WHITE,
        title: `${SECONDARY} ${CLAMP}`,
        arrow: 'h-6',
        thumbnail: 'size-11',
        topBadge: 'h-5',
    },
    elsys: {
        header: `${PRIMARY} ${CLAMP} text-body-l font-medium`,
        headerH1: '',
        subheader: `${SECONDARY} ${CLAMP} text-body`,
        subheaderWhite: SUBHEADER_WHITE,
        title: `${SECONDARY} ${CLAMP}`,
        arrow: 'h-block-header-arrow-body-l',
        thumbnail: 'size-11',
        topBadge: 'h-5',
    },
    prinys: {
        header: `${PRIMARY} ${CLAMP} text-title-s font-medium`,
        headerH1: '',
        subheader: `${SECONDARY} ${CLAMP} text-body-l`,
        subheaderWhite: SUBHEADER_WHITE,
        title: `${SECONDARY} ${CLAMP}`,
        arrow: 'h-7',
        thumbnail: 'size-11',
        topBadge: 'h-5',
    },
    ferko: {
        header: `${PRIMARY} ${WRAP} text-title-s font-bold`,
        headerH1: 'text-title-s',
        subheader: `${SECONDARY} ${WRAP} text-body`,
        subheaderWhite: SUBHEADER_WHITE,
        title: `${SECONDARY} ${CLAMP}`,
        arrow: 'h-7',
        thumbnail: 'size-11',
        topBadge: 'h-5',
    },
    ferkoSmall: {
        header: `${PRIMARY} ${WRAP} text-subtitle font-bold`,
        headerH1: 'text-subtitle',
        subheader: `${SECONDARY} ${WRAP} text-body`,
        subheaderWhite: SUBHEADER_WHITE,
        title: `${SECONDARY} ${CLAMP}`,
        arrow: 'h-6',
        thumbnail: 'size-11',
        topBadge: 'h-5',
    },
    page: {
        header: `${PRIMARY} ${CLAMP} font-medium`,
        headerH1: 'text-title-m',
        subheader: `${SECONDARY} ${CLAMP}`,
        subheaderWhite: SUBHEADER_WHITE,
        title: `${SECONDARY} ${CLAMP}`,
        arrow: 'h-6',
        thumbnail: 'size-11',
        topBadge: 'h-5',
    },
    pageLarge: {
        header: `${PRIMARY} ${CLAMP} font-medium`,
        headerH1: 'text-title-l',
        subheader: `${SECONDARY} ${CLAMP}`,
        subheaderWhite: SUBHEADER_WHITE,
        title: `${SECONDARY} ${CLAMP}`,
        arrow: 'h-6',
        thumbnail: 'size-11',
        topBadge: 'h-5',
    },
    section: {
        header: `${PRIMARY} ${WRAP} block text-subtitle font-bold`,
        headerH1: '',
        subheader: `${WRAP} block text-caption font-regular text-text-base-secondary`,
        subheaderWhite: `${WRAP} block text-caption font-regular text-text-base-secondary`,
        title: `${SECONDARY} ${CLAMP}`,
        arrow: 'h-6',
        thumbnail: 'size-11',
        topBadge: 'h-5',
    },
    group: {
        header: `${CLAMP} text-body font-bold text-text-base-tertiary`,
        headerH1: '',
        subheader: `${SECONDARY} ${CLAMP} text-caption`,
        subheaderWhite: SUBHEADER_WHITE,
        title: `${SECONDARY} ${CLAMP} text-caption`,
        arrow: 'h-5',
        thumbnail: 'size-11',
        topBadge: 'h-5',
    },
};

const COMPOSITION_CLASS: Record<BlockHeaderCompositionCodename, string> = {
    tebhat: 'items-center gap-2',
    chep: 'items-start gap-2',
    chepWhite: 'items-start gap-2',
    nigbo: 'items-start gap-2',
    ullaz: 'items-center gap-2',
    zel: 'items-start gap-3',
    apken: 'items-start gap-3',
    vaal: 'items-center gap-2',
};

const ROW = 'flex min-w-0 flex-1 flex-nowrap items-center gap-2';
const BLOCK = 'flex min-w-0 flex-1 flex-col gap-1 overflow-hidden';

const BLOCK_HEADER_SIZE_CODENAME = {
    'subtitle-medium': 'elkas',
    'title-bold-large': 'zylros',
    'body-large-medium': 'barros',
    'title-bold': 'barxiron',
    'subtitle-bold': 'sylnan',
    'title-medium': 'sarben',
    'body-large-medium-relaxed': 'elsys',
    'title-medium-relaxed': 'prinys',
    'title-bold-wrap': 'ferko',
    'subtitle-bold-wrap': 'ferkoSmall',
} as const satisfies Record<string, BlockHeaderSizeCodename>;

type BlockHeaderSizeName = keyof typeof BLOCK_HEADER_SIZE_CODENAME;
type BlockHeaderSize = BlockHeaderSizeName | BlockHeaderSizeCodename;

const toBlockHeaderSizeCodename = (value: BlockHeaderSize): BlockHeaderSizeCodename =>
    value in BLOCK_HEADER_SIZE_CODENAME ? BLOCK_HEADER_SIZE_CODENAME[value as BlockHeaderSizeName] : (value as BlockHeaderSizeCodename);

const BLOCK_HEADER_COMPOSITION_CODENAME = {
    plain: 'tebhat',
    subheader: 'chep',
    'subheader-white': 'chepWhite',
    overline: 'nigbo',
    thumbnail: 'ullaz',
    'thumbnail-caption': 'zel',
    'thumbnail-overline': 'apken',
    'top-badge': 'vaal',
} as const satisfies Record<string, BlockHeaderCompositionCodename>;

type BlockHeaderCompositionName = keyof typeof BLOCK_HEADER_COMPOSITION_CODENAME;
type BlockHeaderComposition = BlockHeaderCompositionName | BlockHeaderCompositionCodename;

const toBlockHeaderCompositionCodename = (value: BlockHeaderComposition): BlockHeaderCompositionCodename =>
    value in BLOCK_HEADER_COMPOSITION_CODENAME ? BLOCK_HEADER_COMPOSITION_CODENAME[value as BlockHeaderCompositionName] : (value as BlockHeaderCompositionCodename);

/**
 * Part, not a section. The heading row of a shelf: title, optional subtitle, thumbnail, badge and arrow; not the shelf itself.
 * Shelves use this row as their title. Do not pick the heading instead of the shelf, and do not use it as a person hero.
 * Sizes (text style), besides page, pageLarge, section and group: subtitle-medium, title-bold-large, body-large-medium, title-bold, subtitle-bold, title-medium, body-large-medium-relaxed, title-medium-relaxed, title-bold-wrap, subtitle-bold-wrap. Older codenames still work: elkas = subtitle-medium, zylros = title-bold-large, barros = body-large-medium, barxiron = title-bold, sylnan = subtitle-bold, sarben = title-medium, elsys = body-large-medium-relaxed, prinys = title-medium-relaxed, ferko = title-bold-wrap, ferkoSmall = subtitle-bold-wrap.
 * Compositions: plain, subheader, subheader-white, overline, thumbnail, thumbnail-caption, thumbnail-overline, top-badge. Older codenames still work: tebhat = plain, chep = subheader, chepWhite = subheader-white, nigbo = overline, ullaz = thumbnail, zel = thumbnail-caption, apken = thumbnail-overline, vaal = top-badge.
 * Copy one of these:
 * - Row heading · subtitle-medium — <BlockHeader header="Продолжить просмотр" />.
 * - With arrow — <BlockHeader header="Новинки подписки" arrowMode="insideTitle" />.
 * - Group label — <BlockHeader header="Настройки и поддержка" size="group" />.
 * - Section with subheader — <BlockHeader header="Родительский контроль" size="section" composition="subheader" subheader="Пин-код защищает от переключения во взрослые аккаунты и от случайных покупок" />.
 * - Page title — <BlockHeader header="Поиск стал умнее" size="page" />.
 * - Thumbnail · thumbnail-caption — <BlockHeader header="Пророк" title="История Александра Пушкина" composition="thumbnail-caption" thumbnail="/asset-manager/ivi/ios/files/images/avatar-preview.png" arrowMode="outsideTitle" />.
 * - Favourite · title-medium — <BlockHeader header="Избранное" size="title-medium" favoriteIcon arrowMode="insideTitle" />.
 * - Dropdown row — <BlockHeader header="Годы" size="body-large-medium-relaxed" arrowMode="outsideTitle" arrowDirection="down" fullWidth />.
 * @labels ivi, component
 */
const BlockHeader = ({
    header,
    subheader,
    title,
    size: sizeProp = 'subtitle-medium',
    composition: compositionProp = 'plain',
    arrowMode = 'none',
    arrowDirection = 'right',
    fullWidth = false,
    thumbnail,
    topBadge,
    favoriteIcon = false,
    className = '',
    onClick,
}: BlockHeaderProps) => {
    const composition = toBlockHeaderCompositionCodename(compositionProp);
    const size = toBlockHeaderSizeCodename(sizeProp);
    const slots = SLOTS[size];
    const hasArrow = arrowMode !== 'none';
    const arrowInside = arrowMode === 'insideTitle';
    const arrowOutside = arrowMode === 'outsideTitle';
    const isFullWidth = fullWidth && hasArrow;

    const isVaal = composition === 'vaal';
    const isSarben = composition === 'tebhat' && (size === 'sarben' || size === 'sarbenSmall');
    const hasSubheader = (composition === 'chep' || composition === 'chepWhite') && subheader;
    const isFerko = size === 'ferko' || size === 'ferkoSmall' || size === 'page' || size === 'pageLarge';
    const hasTitle = (composition === 'nigbo' || composition === 'zel' || composition === 'apken') && title;
    const hasThumbnail = (composition === 'ullaz' || composition === 'zel' || composition === 'apken') && thumbnail;

    const renderTopBadge = () => {
        if (!isVaal || !topBadge) return null;
        return (
            <div className="shrink-0">
                <img src={topBadge} alt="TOP" className={`w-auto ${slots.topBadge}`} />
            </div>
        );
    };

    const renderFavoriteIcon = () => {
        if (!isSarben || !favoriteIcon) return null;
        return (
            <div className="flex shrink-0 items-center justify-center">
                <img src="/asset-manager/ivi/ios/files/images/icons/default_favorite_20.svg" alt="" className="size-5" />
            </div>
        );
    };

    const renderThumbnail = () => {
        if (!hasThumbnail) return null;
        return (
            <div
                className={`shrink-0 overflow-hidden rounded-md ${slots.thumbnail} ${composition === 'ullaz' ? 'self-center' : 'self-start'}`}
            >
                <img src={thumbnail} alt="" className="size-full object-cover" />
            </div>
        );
    };

    const renderArrow = () => {
        if (!hasArrow) return null;
        const height = composition === 'tebhat' || composition === 'ullaz' ? 'h-auto' : slots.arrow;
        const offset = arrowOutside && (composition === 'nigbo' || composition === 'apken') ? 'mt-5' : '';
        return (
            <div
                className={[
                    'flex shrink-0 items-center justify-center opacity-56',
                    height,
                    offset,
                    isFullWidth ? 'ml-auto' : '',
                    arrowDirection === 'down' ? 'rotate-90' : '',
                ].join(' ')}
            >
                <ArrowIcon name="right" size={16} />
            </div>
        );
    };

    const renderArrowCircle = () => {
        if (!isSarben || arrowMode !== 'insideTitle') return null;
        return (
            <div className="flex shrink-0 items-center justify-center">
                <ArrowIcon name="right_circle" size={size === 'sarben' ? 20 : 16} />
            </div>
        );
    };

    const renderTitle = () => {
        if (!hasTitle) return null;
        return <span className={slots.title}>{title}</span>;
    };

    const renderSubheader = () => {
        if (!hasSubheader) return null;
        return <span className={composition === 'chepWhite' ? slots.subheaderWhite : slots.subheader}>{subheader}</span>;
    };

    const renderHeader = () => {
        if (isFerko) {
            return (
                <h1 className={`m-0 p-0 font-bold whitespace-normal ${PRIMARY} overflow-visible ${slots.headerH1}`}>{header}</h1>
            );
        }
        return <span className={slots.header}>{header}</span>;
    };

    const renderPlainHeader = () => <span className={slots.header}>{header}</span>;

    const renderSimpleHeader = () => (
        <div className={ROW}>
            {renderHeader()}
            {hasArrow && renderArrow()}
        </div>
    );

    const renderHeaderWithSubheader = () => (
        <>
            <div className={BLOCK}>
                <div className={ROW}>
                    {renderHeader()}
                    {arrowInside && renderArrow()}
                </div>
                {renderSubheader()}
            </div>
            {arrowOutside && renderArrow()}
        </>
    );

    const renderHeaderWithTitle = () => (
        <>
            <div className={BLOCK}>
                {renderTitle()}
                <div className={ROW}>
                    {renderPlainHeader()}
                    {arrowInside && renderArrow()}
                </div>
            </div>
            {arrowOutside && renderArrow()}
        </>
    );

    const renderHeaderWithThumbnail = () => {
        if (composition === 'apken') {
            return (
                <>
                    {renderThumbnail()}
                    <div className={BLOCK}>
                        {renderTitle()}
                        <div className={ROW}>
                            {renderPlainHeader()}
                            {arrowInside && renderArrow()}
                        </div>
                    </div>
                    {arrowOutside && renderArrow()}
                </>
            );
        }
        if (composition === 'zel') {
            return (
                <>
                    {renderThumbnail()}
                    <div className={BLOCK}>
                        <div className={ROW}>
                            {renderPlainHeader()}
                            {arrowInside && renderArrow()}
                        </div>
                        <span className={slots.title}>{title}</span>
                    </div>
                    {arrowOutside && renderArrow()}
                </>
            );
        }
        return (
            <>
                {renderThumbnail()}
                <div className={BLOCK}>
                    <div className={ROW}>
                        {renderPlainHeader()}
                        {arrowInside && renderArrow()}
                    </div>
                </div>
                {arrowOutside && renderArrow()}
            </>
        );
    };

    const renderVaalHeader = () => (
        <>
            {renderTopBadge()}
            {renderPlainHeader()}
        </>
    );

    const renderSarbenHeader = () => (
        <>
            <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-block-header-favorite">
                    {renderFavoriteIcon()}
                </div>
                {renderPlainHeader()}
            </div>
            {renderArrowCircle()}
        </>
    );

    const renderContent = () => {
        if (isSarben) return renderSarbenHeader();
        if (isVaal) return renderVaalHeader();
        if (composition === 'ullaz' || composition === 'zel' || composition === 'apken') return renderHeaderWithThumbnail();
        if (composition === 'nigbo') return renderHeaderWithTitle();
        if (composition === 'chep' || composition === 'chepWhite') return renderHeaderWithSubheader();
        return renderSimpleHeader();
    };

    return (
        <div
            className={[
                'flex w-full flex-nowrap font-sans',
                isSarben ? 'items-center gap-3' : COMPOSITION_CLASS[composition],
                isFullWidth ? 'justify-between' : '',
                onClick ? 'cursor-pointer' : 'cursor-default',
                className,
            ].join(' ')}
            onClick={onClick}
            role={onClick ? 'button' : undefined}
            tabIndex={onClick ? 0 : undefined}
        >
            {renderContent()}
        </div>
    );
};

export const blockHeaderMeta = {
    onClick: { hidden: true },
    className: { hidden: true },
    composition: { label: 'Layout' },
    subheader: { hideable: true },
    title: { hideable: true },
    thumbnail: { hideable: true },
    topBadge: { hideable: true, label: 'TOP badge' },
    favoriteIcon: { hideable: true, label: 'Favourite' },
} satisfies PropMeta<BlockHeaderProps>;

export const blockHeaderVariants = [
    { name: 'Row heading · elkas', element: <BlockHeader header="Продолжить просмотр" /> },
    { name: 'With arrow', element: <BlockHeader header="Новинки подписки" arrowMode="insideTitle" /> },
    { name: 'Group label', element: <BlockHeader header="Настройки и поддержка" size="group" /> },
    {
        name: 'Section with subheader',
        element: (
            <BlockHeader
                header="Родительский контроль"
                size="section"
                composition="chep"
                subheader="Пин-код защищает от переключения во взрослые аккаунты и от случайных покупок"
            />
        ),
    },
    { name: 'Page title', element: <BlockHeader header="Поиск стал умнее" size="page" /> },
    {
        name: 'Thumbnail · zel',
        element: (
            <BlockHeader
                header="Пророк"
                title="История Александра Пушкина"
                composition="zel"
                thumbnail="/asset-manager/ivi/ios/files/images/avatar-preview.png"
                arrowMode="outsideTitle"
            />
        ),
    },
    {
        name: 'Favourite · sarben',
        element: <BlockHeader header="Избранное" size="sarben" favoriteIcon arrowMode="insideTitle" />,
    },
    {
        name: 'Dropdown row',
        element: <BlockHeader header="Годы" size="elsys" arrowMode="outsideTitle" arrowDirection="down" fullWidth />,
    },
] satisfies ComponentVariants;

const PREVIEW_THUMBNAIL = '/asset-manager/ivi/ios/files/images/avatar-preview.png';

const PreviewGroup = ({ label, children }: { label: Text; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="font-sans text-callout leading-normal font-medium text-text-base-tertiary">{label}</span>
        <div className="flex max-w-block-header-preview flex-col gap-4">{children}</div>
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-6">
        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-normal font-medium text-text-base-tertiary">Sizes</span>
            <BlockHeader header="Настройки и поддержка" size="group" />
            <div className="flex max-w-block-header-preview flex-col gap-4">
                <BlockHeader header="elkas — 20/24" size="elkas" />
                <BlockHeader header="zylros — 24/28" size="zylros" />
                <BlockHeader header="barros — 17/22" size="barros" />
                <BlockHeader header="komus — 20/24" size="komus" />
                <BlockHeader header="elsys — 17/22" size="elsys" />
                <BlockHeader header="prinys — 24/28" size="prinys" />
                <BlockHeader header="ferko — h1" size="ferko" />
                <BlockHeader header="ferkoSmall — h1" size="ferkoSmall" />
                <BlockHeader header="pageLarge — 32/36" size="pageLarge" />
                <BlockHeader header="section — 20/24" size="section" />
                <BlockHeader
                    header="Родительский контроль"
                    size="section"
                    composition="chep"
                    subheader="Пин-код защищает от переключения во взрослые аккаунты и от случайных покупок"
                />
            </div>
        </div>
        <PreviewGroup label="Compositions">
            <BlockHeader header="tebhat" composition="tebhat" />
            <BlockHeader header="chep" subheader="Subheader text" composition="chep" />
            <BlockHeader header="chepWhite" subheader="Subheader text" composition="chepWhite" />
            <BlockHeader header="nigbo" title="Title above" composition="nigbo" />
            <BlockHeader header="ullaz" composition="ullaz" thumbnail={PREVIEW_THUMBNAIL} />
            <BlockHeader header="zel" title="Subtitle below" composition="zel" thumbnail={PREVIEW_THUMBNAIL} />
            <BlockHeader header="apken" title="Title above" composition="apken" thumbnail={PREVIEW_THUMBNAIL} />
        </PreviewGroup>
        <PreviewGroup label="Arrows">
            <BlockHeader header="outsideTitle" arrowMode="outsideTitle" />
            <BlockHeader header="insideTitle" arrowMode="insideTitle" />
            <BlockHeader header="arrow down" arrowMode="outsideTitle" arrowDirection="down" />
            <BlockHeader header="fullWidth" arrowMode="outsideTitle" fullWidth />
        </PreviewGroup>
        <PreviewGroup label="Sarben">
            <BlockHeader header="sarben" size="sarben" favoriteIcon arrowMode="insideTitle" />
            <BlockHeader header="sarbenSmall" size="sarbenSmall" favoriteIcon arrowMode="insideTitle" />
        </PreviewGroup>
    </div>
);

export { BlockHeader };
export { Preview as BlockHeaderPreview };
