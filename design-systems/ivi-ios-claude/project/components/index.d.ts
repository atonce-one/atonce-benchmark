import type { ButtonHTMLAttributes, CSSProperties, ComponentProps, HTMLInputTypeAttribute, InputHTMLAttributes, Key, KeyboardEvent, KeyboardEventHandler, ReactElement, ReactNode, Ref, TextareaHTMLAttributes } from 'react';

type Text = string;
type Multiline = string;
type Color = string;
type DateString = string;
type ImagePath = string;

type ComponentVariants = Array<{
  name: string;
  element: ReactElement;
}>;

type Range<
  Min extends number,
  Max extends number,
  Step extends number = 1,
> = [Min, Max, Step] extends [number, number, number] ? number : never;

type PropMeta<P> = Partial<
  Record<keyof P, { label?: string; hidden?: boolean; hideable?: boolean }>
>;

// Accordion
type AccordionProps = {
    title: Text;
    children?: ReactNode;
    description?: Multiline;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    state?: 'idle' | 'pressed';
    className?: Text;
};
export declare function Accordion(props: AccordionProps): JSX.Element;

// ActorHeader
type ActorHeaderProps = {
    name?: Text;
    role?: Text;
    imageSrc?: ImagePath;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function ActorHeader(props: ActorHeaderProps): JSX.Element;

// Actors
type ActorsProps = {
    loading?: 'eager' | 'lazy';
    name: Text;
    surname: Text;
    quantity: Text;
    photo?: boolean;
    photoUrl?: ImagePath;
};
export declare function Actors(props: ActorsProps): JSX.Element;

// AdvantageIcon
type AdvantageIconAdvantageName = "cup" | "exclusive" | "quality" | "kids_avatar" | "lang_original" | "movies" | "no_ads";
type AdvantageIconSize = 12 | 16 | 20 | 32 | 40 | 56 | 72;
type AdvantageIconProps = {
    color?: Color;
    name: AdvantageIconAdvantageName;
    size?: AdvantageIconSize;
    className?: Text;
};
export declare function AdvantageIcon(props: AdvantageIconProps): JSX.Element;

// AgeBadge
type AgeBadgeAgeRating = '0+' | '6+' | '12+' | '16+' | '18+';
type AgeBadgeProps = {
    age: AgeBadgeAgeRating;
    className?: Text;
};
export declare function AgeBadge(props: AgeBadgeProps): JSX.Element;

// AppIconPicker
type AppIconPickerSidePadding = 'Default' | 'None' | 'Escape';
type AppIconPickerItem = {
    id: Text;
    label: Text;
    imageSrc: ImagePath;
    disabled?: boolean;
};
type AppIconPickerProps = {
    items?: AppIconPickerItem[];
    children?: ReactNode;
    header?: Text;
    count?: number;
    value?: Text;
    defaultValue?: Text;
    onChange?: (id: string) => void;
    disabled?: boolean;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: AppIconPickerSidePadding;
    className?: Text;
};
type AppIconPickerPillarElement = ReactElement<ComponentProps<typeof AvatarPillar>>;
export declare function AppIconPicker(props: AppIconPickerProps): JSX.Element;

// ArrowIcon
type ArrowIconArrowName = "left" | "right" | "up" | "down" | "left_straight" | "right_straight" | "up_straight" | "down_straight" | "right_circle" | "round_right" | "round_right_outline" | "filled_left" | "filled_right" | "filled_top" | "tail_up" | "tail_up_right" | "guide_sign_up_left" | "guide_sign_up_right" | "guide_sign_down_left" | "guide_sign_down_left_alt" | "guide_sign_down_right";
type ArrowIconSize = 8 | 12 | 16 | 20 | 32 | 40 | 56 | 64 | 72;
type ArrowIconProps = {
    color?: Color;
    name: ArrowIconArrowName;
    size?: ArrowIconSize;
    className?: Text;
};
export declare function ArrowIcon(props: ArrowIconProps): JSX.Element;

// Artwork
type ArtworkFrame = 'bleed' | 'mark';
type ArtworkProps = {
    imageSrc: ImagePath;
    alt?: Text;
    frame?: ArtworkFrame;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function Artwork(props: ArtworkProps): JSX.Element;

// Avatar
type AvatarSizeCodename =
    | 'raffle'
    | 'rona'
    | 'cloven'
    | 'sheza'
    | 'eros'
    | 'kira'
    | 'esprit'
    | 'toric'
    | 'dolby'
    | 'snowey'
    | 'athena'
    | 'lugano'
    | 'raven'
    | 'gatsby'
    | 'essen'
    | 'flare';
type AvatarProps = {
    loading?: 'eager' | 'lazy';
    alt?: Text;
    fallbackImageSrc?: ImagePath;
    size?: AvatarSize;
    imageSrc?: ImagePath;
    letter?: Text;
    letterColor?: Color;
    name?: Text;
    hasSelectOverlay?: boolean;
    hasEditOverlay?: boolean;
    hasLoadingOverlay?: boolean;
    className?: Text;
};
type AvatarSizeName = keyof typeof AVATAR_SIZE_CODENAME;
type AvatarSize = AvatarSizeName | AvatarSizeCodename;
export declare function Avatar(props: AvatarProps): JSX.Element;

// AvatarGroup
type AvatarGroupItem = {
    id: Text;
    imageSrc?: ImagePath;
    letter?: Text;
    title?: Text;
};
type AvatarGroupSize = 24 | 32;
type AvatarGroupSurface = 'auto' | 'page' | 'plate';
type AvatarGroupProps = {
    items?: AvatarGroupItem[];
    emptySlots?: Range<0, 8>;
    maxVisible?: Range<1, 8>;
    size?: AvatarGroupSize;
    surface?: AvatarGroupSurface;
    showAdd?: boolean;
    enabled?: boolean;
    onAdd?: () => void;
    ariaLabel?: Text;
    className?: Text;
};
export declare function AvatarGroup(props: AvatarGroupProps): JSX.Element;

// AvatarPillar
type AvatarPillarSize = 44 | 56 | 72;
type AvatarPillarShape = 'rounded' | 'circle';
type AvatarPillarProps = {
    title: Text;
    imageSrc?: ImagePath;
    letter?: Text;
    size?: AvatarPillarSize;
    shape?: AvatarPillarShape;
    selected?: boolean;
    enabled?: boolean;
    pressed?: boolean;
    selectionMode?: 'toggle' | 'single';
    value?: Text;
    onClick?: () => void;
    onKeyDown?: KeyboardEventHandler<HTMLButtonElement>;
    tabIndex?: number;
    className?: Text;
};
export declare function AvatarPillar(props: AvatarPillarProps): JSX.Element;

// Awards
type AwardsType =
    | 'berlin'
    | 'british-afta'
    | 'cannes'
    | 'cesar'
    | 'default'
    | 'emmy'
    | 'golden-globe'
    | 'malina'
    | 'mtv'
    | 'nika'
    | 'oscar'
    | 'saguild'
    | 'saturn'
    | 'venecia';
type AwardsVariant = 'gold' | 'silver';
type AwardsSizeCodename = 'torhen' | 'artos' | 'cregan';
type AwardsProps = {
    type?: AwardsType;
    variant?: AwardsVariant;
    size?: AwardsSize;
    year?: Text;
    nomination?: Text;
    showLabel?: boolean;
    className?: Text;
};
type AwardsSizeName = keyof typeof AWARDS_SIZE_CODENAME;
type AwardsSize = AwardsSizeName | AwardsSizeCodename;
export declare function Awards(props: AwardsProps): JSX.Element;

// BlockHeader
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
type BlockHeaderSizeName = keyof typeof BLOCK_HEADER_SIZE_CODENAME;
type BlockHeaderSize = BlockHeaderSizeName | BlockHeaderSizeCodename;
type BlockHeaderCompositionName = keyof typeof BLOCK_HEADER_COMPOSITION_CODENAME;
type BlockHeaderComposition = BlockHeaderCompositionName | BlockHeaderCompositionCodename;
export declare function BlockHeader(props: BlockHeaderProps): JSX.Element;

// BrickTile
type BrickTileSizeCodename = 'elnasa' | 'phine' | 'grysho' | 'zati' | 'amlofe';
type BrickTileAvailability = 'available' | 'unavailable';
type BrickTileBasicSize = 'elnasa' | 'phine';
type BrickTilePromoSize = 'grysho' | 'zati';
type BrickTileProps = {
    size?: BrickTileSize;
    availability?: BrickTileAvailability;
    header?: Text;
    subheader?: Multiline;
    caption?: Multiline;
    captionNote?: Text;
    hasIcon?: boolean;
    iconSrc?: ImagePath;
    subscriptionBadges?: Array<{
        style?: 'brand' | 'white' | 'dark' | 'transparent' | 'linus' | 'azom' | 'gwyn' | 'danika';
        brand?: 'ivi' | 'amediateka' | 'paramount' | 'start' | 'currency_ruble' | 'tv' | 'pull' | 'reposition_ivi' | 'kinopoisk' | 'yandexPlus';
    }>;
    textBadge?: Text;
    backgroundImage?: ImagePath;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
};
type BrickTileSizeName = keyof typeof BRICK_TILE_SIZE_CODENAME;
type BrickTileSize = BrickTileSizeName | BrickTileSizeCodename;
export declare function BrickTile(props: BrickTileProps): JSX.Element;

// BroadPosterBlock
type BroadPosterBlockStatusType = 'default' | 'success' | 'subscription' | 'error' | 'preorder';
type BroadPosterBlockProps = {
    loading?: 'eager' | 'lazy';
    posterImage?: ImagePath;
    title?: Text;
    subtitle?: Multiline;
    duration?: Text;
    status?: BroadPosterBlockStatusType;
    statusText?: Text;
    showPoster?: boolean;
    showDownload?: boolean;
    showAgeBadge?: boolean;
    age?: '0+' | '6+' | '12+' | '16+' | '18+';
    className?: Text;
};
type BroadPosterBlockLayout = 'plain' | 'download';
export declare function BroadPosterBlock(props: BroadPosterBlockProps): JSX.Element;

// BroadcastCard
type BroadcastCardBroadcastBadge = 'live' | 'soon';
type BroadcastCardProps = {
    imageSrc: ImagePath;
    title: Text;
    meta?: Text;
    badge?: Text;
    badgeTone?: BroadcastCardBroadcastBadge;
};
export declare function BroadcastCard(props: BroadcastCardProps): JSX.Element;

// Button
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
export declare function Button(props: ButtonProps): JSX.Element;

// ButtonLoader
type ButtonLoaderSize = 16 | 20;
type ButtonLoaderProps = {
    size?: ButtonLoaderSize;
    className?: Text;
};
export declare function ButtonLoader(props: ButtonLoaderProps): JSX.Element;

// CardActions
type CardActionsSize = 'small' | 'medium' | 'large';
type CardActionsActionType = 'favorite' | 'download' | 'share' | 'play';
type CardActionsProps = {
    playing?: boolean;
    onPlayClick?: () => void;
    layout?: 'default' | 'docked' | 'vertical';
    size?: CardActionsSize;
    actions?: CardActionsActionType[];
    isFavorite?: boolean;
    onFavoriteClick?: () => void;
    onDownloadClick?: () => void;
    onShareClick?: () => void;
};
type CardActionsButtonProps = ComponentProps<typeof Button>;
export declare function CardActions(props: CardActionsProps): JSX.Element;

// CastAndCrew
type CastAndCrewPerson = {
    name: Text;
    surname: Text;
    quantity: Text;
    photoUrl: ImagePath;
};
type CastAndCrewLayout = 'default' | 'detail';
type CastAndCrewProps = {
    layout?: CastAndCrewLayout;
    header?: Text;
    people?: CastAndCrewPerson[];
};
export declare function CastAndCrew(props: CastAndCrewProps): JSX.Element;

// CategoryTabs
type CategoryTabsVariant = 'default' | 'subscription' | 'feed';
type CategoryTabsCategoryTabItem = {
    emphasis?: 'default' | 'outlined';
    label: Text;
    status?: 'idle' | 'selected';
    showIcon?: boolean;
    iconSrc?: ImagePath;
};
type CategoryTabsProps = {
    imageSrc?: ImagePath;
    variant?: CategoryTabsVariant;
    onItemClick?: (index: number) => void;
    items?: CategoryTabsCategoryTabItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function CategoryTabs(props: CategoryTabsProps): JSX.Element;

// Cell
type CellButtonStyle = "success" | "primary" | "secondaryOverlay" | "secondaryBlur" | "tertiary" | "tertiarySubtle" | "player" | "playerBlur" | "lightBlur" | "lightOverlay" | "highlight" | "outline" | "promo" | "plate" | "selected" | "white" | "brandOutline" | "kioshi" | "makoto" | "honoto" | "ran" | "toshi" | "dafu" | "betane" | "tefumi" | "etose" | "hokan" | "iekichi" | "setada" | "esano" | "eri";
type CellProps = {
    title: Text;
    iconSize?: 20 | 32;
    trailingView?: ReactNode;
    subtitleLines?: 'none' | 'two';
    size?: 'small' | 'medium' | 'regular';
    subtitlePosition?: 'above' | 'below';
    subtitle?: Multiline;
    style?: 'transparent' | 'primary';
    state?: 'idle' | 'pressed' | 'disabled';
    actionType?: 'empty' | 'shevron' | 'switcher' | 'buttonRight' | 'buttonDown';
    leftSide?: ReactNode;
    leftSideType?: 'icon' | 'avatar' | 'bankCard';
    promoText?: Text;
    promoNote?: Text;
    promoLinePosition?: 'above' | 'below' | 'inline' | 'beforeSubtitle';
    promoVariant?: TextBadgeVariant;
    promoIcon?: ReactNode;
    meta?: Text;
    buttonText?: Text;
    buttonStyle?: CellButtonStyle;
    onAction?: () => void;
    checked?: boolean;
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    hasDivider?: boolean;
    className?: Text;
};
type CellSize = NonNullable<CellProps['size']>;
export declare function Cell(props: CellProps): JSX.Element;

// CellGroup
type CellGroupSidePadding = 'Default' | 'None' | 'Escape';
type CellGroupSectionBackground = 'Transparent' | 'Primary' | 'Secondary';
type CellGroupSectionGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
type CellGroupProps = {
    title?: Text;
    children?: ReactNode;
    appearance?: 'plate' | 'outlined' | 'transparent';
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: CellGroupSidePadding;
    background?: CellGroupSectionBackground;
    backgroundColor?: Color;
    gap?: CellGroupSectionGap;
    className?: Text;
    ariaLabelledBy?: Text;
    density?: 'default' | 'subscription';
    titlePlacement?: 'outside' | 'inside';
    titleTone?: 'default' | 'error';
    footer?: ReactNode;
    footerInset?: 'none' | 'text';
};
export declare function CellGroup(props: CellGroupProps): JSX.Element;

// ChannelCard
type ChannelCardProps = {
    logoSrc: ImagePath;
    name: Text;
    program: Text;
    description?: Multiline;
    meta?: Text;
};
export declare function ChannelCard(props: ChannelCardProps): JSX.Element;

// ChapterCard
type ChapterCardType = 'normal' | 'error' | 'success';
type ChapterCardScreenSize = '<600' | '>600';
type ChapterCardProps = {
    title?: Text;
    description?: Multiline;
    duration?: Text;
    type?: ChapterCardType;
    status?: 'active' | 'inactive';
    screenSize?: ChapterCardScreenSize;
    playbackState?: 'idle' | 'play' | 'pause' | 'finished' | 'ad';
    subtitle?: Text;
    disabled?: boolean;
    state?: 'idle' | 'pressed';
    hasDescription?: boolean;
    hasRightSide?: boolean;
    rightSide?: ReactNode;
    actionType?: 'lock' | 'download' | 'play' | 'none';
    badgeText?: Text;
    onClick?: () => void;
    onAction?: () => void;
    className?: Text;
};
export declare function ChapterCard(props: ChapterCardProps): JSX.Element;

// CheckOption
type CheckOptionProps = {
    label: Text;
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
};
export declare function CheckOption(props: CheckOptionProps): JSX.Element;

// ContentTypeIcon
type ContentTypeIconContentTypeName = "magnet" | "balloon" | "puzzle" | "blinking_eyes" | "unicorn" | "meteorite" | "matchstick" | "happy_face" | "whirlpool" | "cookie" | "cherry" | "medal" | "parchment" | "oscar" | "wreath_duo";
type ContentTypeIconSize = 12 | 16 | 20 | 32 | 40 | 56 | 64 | 72;
type ContentTypeIconProps = {
    name: ContentTypeIconContentTypeName;
    color?: Color;
    size?: ContentTypeIconSize;
    className?: Text;
};
export declare function ContentTypeIcon(props: ContentTypeIconProps): JSX.Element;

// ContinueWatching
type ContinueWatchingContinueItem = {
    newLabel?: Text;
    posterUrl: ImagePath;
    title: Text;
    subtitle?: Text;
    remainingTime?: Text;
    progress?: Range<0, 100>;
};
type ContinueWatchingVariant = 'default' | 'feed';
type ContinueWatchingProps = {
    variant?: ContinueWatchingVariant;
    onItemClick?: (index: number) => void;
    onItemAction?: (index: number) => void;
    header?: Text;
    items?: ContinueWatchingContinueItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function ContinueWatching(props: ContinueWatchingProps): JSX.Element;

// Countries
type CountriesCountryCode =
    | 'can'
    | 'deu'
    | 'esp'
    | 'fra'
    | 'gbr'
    | 'ita'
    | 'kaz'
    | 'rus'
    | 'turk'
    | 'ukr'
    | 'usa'
    | 'usr'
    | 'uzb'
    | 'aze'
    | 'arm'
    | 'bel'
    | 'geo'
    | 'kyr'
    | 'mol'
    | 'taj'
    | 'tur';
type CountriesProps = {
    country: CountriesCountryCode;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};
export declare function Countries(props: CountriesProps): JSX.Element;

// DefaultIcon
type DefaultIconName = "audio" | "about" | "attach" | "avatar" | "back_stb" | "burger" | "catalog" | "catalog_add" | "certificate" | "clock" | "close_circle" | "collection" | "content_actions" | "copy" | "delete" | "developer" | "download" | "edit" | "edit_avatar" | "email" | "epg" | "exit" | "external_link" | "favorite" | "favorite_remove" | "filter" | "fragment" | "help" | "hide" | "home" | "list" | "lock" | "marathon" | "marathon_off" | "menu" | "more" | "multiseries" | "on_air" | "person" | "pull" | "pull_solid" | "referral" | "refresh" | "search" | "search_catalog" | "see_all" | "serials" | "settings" | "share" | "show" | "signin" | "similar" | "sort" | "support" | "tech_questions" | "tv_channels" | "user_add" | "user_adult" | "user_kid" | "voice_search" | "voice_search_solid" | "wreath_left" | "wreath_right";
type DefaultIconSize = 8 | 12 | 16 | 20 | 32 | 40 | 56 | 64 | 72;
type DefaultIconCloseCircleBg = "light" | "dark";
type DefaultIconProps = {
    color?: Color;
    name: DefaultIconName;
    size?: DefaultIconSize;
    bg?: DefaultIconCloseCircleBg;
    className?: Text;
};
export declare function DefaultIcon(props: DefaultIconProps): JSX.Element;

// DeviceIcon
type DeviceIconDeviceName = "any_dev" | "browser" | "consoles" | "desktop_devices" | "laptop" | "mobile" | "smart_tv" | "smart_tv_promo" | "telephone" | "tv_consoles" | "tv_plus";
type DeviceIconSize = 16 | 20 | 32 | 40 | 56 | 72;
type DeviceIconProps = {
    name: DeviceIconDeviceName;
    size?: DeviceIconSize;
    className?: Text;
    color?: Color;
};
export declare function DeviceIcon(props: DeviceIconProps): JSX.Element;

// DownloadsList
type DownloadsListItem = {
    posterImage: ImagePath;
    title: Text;
    subtitle: Text;
    duration: Text;
};
type DownloadsListProps = {
    items?: DownloadsListItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function DownloadsList(props: DownloadsListProps): JSX.Element;

// DropdownFilters
type DropdownFiltersDropdownFilterItem = {
    header: Text;
};
type DropdownFiltersProps = {
    items?: DropdownFiltersDropdownFilterItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function DropdownFilters(props: DropdownFiltersProps): JSX.Element;

// EmotionIcon
type EmotionIconEmotionName = "claim" | "negative" | "dislike" | "neutral" | "like" | "love";
type EmotionIconSize = 16 | 20 | 32 | 40 | 56 | 64 | 72;
type EmotionIconProps = {
    name: EmotionIconEmotionName;
    size?: EmotionIconSize;
    className?: Text;
};
export declare function EmotionIcon(props: EmotionIconProps): JSX.Element;

// EmptyState
type EmptyStateProps = {
    icon?: ComponentProps<typeof DefaultIcon>['name'];
    caption: Text;
};
export declare function EmptyState(props: EmptyStateProps): JSX.Element;

// EpisodeDownloadList
type EpisodeDownloadListEpisodeDownloadState = 'idle' | 'downloading' | 'paused' | 'completed' | 'error' | 'disabled';
type EpisodeDownloadListEpisodeDownloadItem = {
    loading?: 'eager' | 'lazy';
    posterUrl?: ImagePath;
    id?: Text;
    state?: EpisodeDownloadListEpisodeDownloadState;
    progress?: Range<0, 100>;
    title: Text;
    duration: Text;
    showDownload?: boolean;
};
type EpisodeDownloadListProps = {
    onAction?: (item: EpisodeDownloadListEpisodeDownloadItem, index: number) => void;
    items?: EpisodeDownloadListEpisodeDownloadItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function EpisodeDownloadList(props: EpisodeDownloadListProps): JSX.Element;

// FeedPostCard
type FeedPostCardFeedPostMetric = {
    text: Text;
    kind: 'viewers' | 'rating' | 'feature' | 'editorial';
    icon?: 'blinking_eyes' | 'magnet' | 'balloon' | 'wreath_duo';
};
type FeedPostCardVariant = 'plain' | 'plate';
type FeedPostCardProps = {
    title?: Text;
    imageSrc?: ImagePath;
    text?: Multiline;
    variant?: FeedPostCardVariant;
    age?: '0+' | '6+' | '12+' | '16+' | '18+';
    selected?: boolean;
    onChange?: (selected: boolean) => void;
    onClick?: () => void;
    contextLabel?: Text;
    onContextClick?: () => void;
    metric?: FeedPostCardFeedPostMetric;
    metadata?: Text[];
    enabled?: boolean;
    inProgress?: boolean;
    loading?: 'eager' | 'lazy';
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};
export declare function FeedPostCard(props: FeedPostCardProps): JSX.Element;

// Filmography
type FilmographyTab = {
    id: Text;
    title: Text;
};
type FilmographyMovie = {
    imageSrc: ImagePath;
    ageValue?: Text;
};
type FilmographyProps = {
    tabs?: FilmographyTab[];
    activeIndex?: number;
    defaultActiveIndex?: number;
    onTabClick?: (index: number) => void;
    movies?: FilmographyMovie[];
    spacingBottom?: Range<0, 12>;
};
export declare function Filmography(props: FilmographyProps): JSX.Element;

// FiltersActions
type FiltersActionsFiltersActionStyle = 'primary' | 'player';
type FiltersActionsFiltersAction = {
    label: Text;
    style?: FiltersActionsFiltersActionStyle;
};
type FiltersActionsProps = {
    actions?: FiltersActionsFiltersAction[];
    primaryLabel?: Text;
    secondaryLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function FiltersActions(props: FiltersActionsProps): JSX.Element;

// FixedSlimPosterBlock
type FixedSlimPosterBlockSizeCodename = 'alra' | 'compact';
type FixedSlimPosterBlockPlatform = 'web' | 'app';
type FixedSlimPosterBlockProps = {
    loading?: 'eager' | 'lazy';
    name?: Text;
    surname?: Text;
    quantity?: Text;
    photoUrl?: ImagePath;
    photo?: boolean;
    size?: FixedSlimPosterBlockSize;
    platform?: FixedSlimPosterBlockPlatform;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};
type FixedSlimPosterBlockSizeName = keyof typeof FIXED_SLIM_POSTER_BLOCK_SIZE_CODENAME;
type FixedSlimPosterBlockSize = FixedSlimPosterBlockSizeName | FixedSlimPosterBlockSizeCodename;
export declare function FixedSlimPosterBlock(props: FixedSlimPosterBlockProps): JSX.Element;

// GenreIcon
type GenreIconGenreName = "action" | "adult" | "adventure" | "american" | "anime" | "arthouse" | "biography" | "classic" | "comedy" | "comics" | "criminal" | "detective" | "disaster" | "documentary" | "dorama" | "drama" | "erotica" | "family" | "fantastic" | "fantasy" | "feature_length" | "foreign" | "historical" | "horror" | "interview" | "kids" | "latino" | "learning" | "medicine" | "melodrama" | "military" | "minidrama" | "multiseries" | "music" | "musical" | "mute" | "mystic" | "noir" | "russian" | "screening" | "short_length" | "soviet" | "spectacle" | "sport" | "thriller" | "turkish" | "tv_show" | "western";
type GenreIconSize = 16 | 24 | 32 | 64;
type GenreIconProps = {
    name: GenreIconGenreName;
    size?: GenreIconSize;
    className?: Text;
    color?: Color;
};
export declare function GenreIcon(props: GenreIconProps): JSX.Element;

// GenresFilter
type GenresFilterGenreItem = {
    title: Text;
    genre?: GenreName;
    iconSrc?: ImagePath;
};
type GenresFilterProps = {
    header?: Text;
    genres?: GenresFilterGenreItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function GenresFilter(props: GenresFilterProps): JSX.Element;

// GradeIcon
type GradeIconGradeName = "heart" | "heart_solid" | "rating" | "rating_half" | "rating_solid" | "thumb_up" | "thumb_up_solid" | "thumb_down" | "thumb_down_solid";
type GradeIconSize = 12 | 16 | 20 | 32 | 40 | 56;
type GradeIconProps = {
    name: GradeIconGradeName;
    size?: GradeIconSize;
    className?: Text;
};
export declare function GradeIcon(props: GradeIconProps): JSX.Element;

// Icon
type IconProps = {
    name: DefaultIconName;
    size?: 8 | 12 | 16 | 20 | 32 | 40 | 56 | 64 | 72;
    bg?: 'light' | 'dark';
    color?: Color;
    className?: Text;
};
export declare function Icon(props: IconProps): JSX.Element;

// InfoLanguagesSubtitlesQuality
type InfoLanguagesSubtitlesQualityInfoLayout = 'default' | 'detail';
type InfoLanguagesSubtitlesQualityProps = {
    layout?: InfoLanguagesSubtitlesQualityInfoLayout;
    languages?: Text;
    subtitles?: Text;
    qualities?: Text[];
};
export declare function InfoLanguagesSubtitlesQuality(props: InfoLanguagesSubtitlesQualityProps): JSX.Element;

// Input
type InputTrailingType = 'icon' | 'button' | 'loader' | 'password';
type InputProps = {
    rounding?: 'base' | 'pill';
    floatingLabel?: boolean;
    value?: Text;
    defaultValue?: Text;
    onChange?: (value: string) => void;
    placeholder?: Text;
    status?: 'active' | 'inactive';
    reaction?: 'normal' | 'error';
    caption?: Text;
    hasCaption?: boolean;
    type?: HTMLInputTypeAttribute;
    leftSide?: ReactNode;
    rightSide?: ReactNode;
    leftSideType?: 'icon' | 'button';
    rightSideType?: InputTrailingType;
    hasLeftSide?: boolean;
    hasRightSide?: boolean;
    onLeftClick?: () => void;
    onRightClick?: () => void;
    leftAriaLabel?: Text;
    rightAriaLabel?: Text;
    hidePassword?: boolean;
    defaultHidePassword?: boolean;
    onHidePasswordChange?: (hidden: boolean) => void;
    disabled?: boolean;
    readOnly?: boolean;
    ariaLabel?: Text;
    className?: Text;
    inputProps?: Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'type' | 'placeholder' | 'disabled' | 'readOnly' | 'className' | 'style' | 'children'>;
};
export declare function Input(props: InputProps): JSX.Element;

// KeyIcon
type KeyIconKeyName = "backspace" | "backspace_key" | "shift" | "shift_solid" | "space";
type KeyIconSize = 16 | 20 | 32;
type KeyIconProps = {
    name: KeyIconKeyName;
    size?: KeyIconSize;
    className?: Text;
};
export declare function KeyIcon(props: KeyIconProps): JSX.Element;

// ListIcon
type ListIconListName = "agreement" | "invoice" | "invoice_lira";
type ListIconSize = 16 | 20 | 32 | 40 | 56;
type ListIconProps = {
    name: ListIconListName;
    size?: ListIconSize;
    className?: Text;
    color?: Color;
};
export declare function ListIcon(props: ListIconProps): JSX.Element;

// MapBackground
type MapBackgroundMapCenter = [
    longitude: number,
    latitude: number,
];
type MapBackgroundMapLibreMapInstance = {
    remove: () => void;
    resize: () => void;
    jumpTo: (options: { center?: MapBackgroundMapCenter; zoom?: number }) => void;
    setStyle: (styleUrl: string) => void;
    once: (eventName: string, listener: () => void) => unknown;
    off: (eventName: string, listener: () => void) => unknown;
    [key: string]: unknown;
};
type MapBackgroundMapLibreNamespace = {
    Map: new (options: {
        container: HTMLElement;
        style: Text;
        center: MapBackgroundMapCenter;
        zoom: number;
        attributionControl?: boolean;
        [key: string]: unknown;
    }) => MapBackgroundMapLibreMapInstance;
    [key: string]: unknown;
};
type MapBackgroundHandle = {
    getMap: () => MapBackgroundMapLibreMapInstance | null;
    getMapLibre: () => MapBackgroundMapLibreNamespace | null;
};
type MapBackgroundProps = {
    ref?: Ref<MapBackgroundHandle>;
    center?: MapBackgroundMapCenter;
    zoom?: Range<0, 22>;
    styleUrl?: Text;
    height?: CSSProperties["height"];
    className?: Text;
    onMapReady?: (map: MapBackgroundMapLibreMapInstance, maplibregl: MapBackgroundMapLibreNamespace) => void;
};
type MapBackgroundMapLibreWindow = Window & {
    maplibregl?: MapBackgroundMapLibreNamespace;
    __mapLibreLoadingPromise?: Promise<MapBackgroundMapLibreNamespace>;
};
export declare function MapBackground(props: MapBackgroundProps): JSX.Element;

// MatchRating
type MatchRatingProps = {
    percent: Range<0, 100>;
    size?: 'small' | 'medium';
    showIcon?: boolean;
    disabled?: boolean;
};
export declare function MatchRating(props: MatchRatingProps): JSX.Element;

// Medallion
type MedallionSizeCodename = 'cobra' | 'zion' | 'falcon' | 'hefty';
type MedallionIcon =
    | 'genre'
    | 'country'
    | 'match'
    | 'rating-ivi'
    | 'rating-kinopoisk'
    | 'rating-imdb'
    | 'avatar'
    | 'award'
    | 'top-10'
    | 'popular';
type MedallionStyleCodename = 'daen' | 'senan';
type MedallionGenreName =
    | 'action'
    | 'adult'
    | 'adventure'
    | 'american'
    | 'anime'
    | 'arthouse'
    | 'biography'
    | 'classic'
    | 'comedy'
    | 'comics'
    | 'criminal'
    | 'detective'
    | 'disaster'
    | 'documentary'
    | 'dorama'
    | 'drama'
    | 'erotica'
    | 'family'
    | 'fantastic'
    | 'fantasy'
    | 'feature_length'
    | 'foreign'
    | 'historical'
    | 'horror'
    | 'interview'
    | 'kids'
    | 'latino'
    | 'learning'
    | 'medicine'
    | 'melodrama'
    | 'military'
    | 'minidrama'
    | 'multiseries'
    | 'music'
    | 'musical'
    | 'mute'
    | 'mystic'
    | 'noir'
    | 'russian'
    | 'screening'
    | 'short_length'
    | 'soviet'
    | 'spectacle'
    | 'sport'
    | 'thriller'
    | 'turkish'
    | 'tv_show'
    | 'western';
type MedallionCountryCode =
    | 'can'
    | 'deu'
    | 'esp'
    | 'fra'
    | 'gbr'
    | 'ita'
    | 'kaz'
    | 'rus'
    | 'turk'
    | 'ukr'
    | 'usa'
    | 'usr'
    | 'uzb'
    | 'aze'
    | 'arm'
    | 'bel'
    | 'geo'
    | 'kyr'
    | 'mol'
    | 'taj'
    | 'tur';
type MedallionAwardType =
    | 'berlin'
    | 'british-afta'
    | 'cannes'
    | 'cesar'
    | 'default'
    | 'emmy'
    | 'golden-globe'
    | 'malina'
    | 'mtv'
    | 'nika'
    | 'oscar'
    | 'saguild'
    | 'saturn'
    | 'venecia';
type MedallionRatingSource = 'ivi' | 'kinopoisk' | 'imdb';
type MedallionProps = {
    size?: MedallionSize;
    icon?: MedallionIcon;
    variant?: MedallionStyle;
    genre?: MedallionGenreName;
    genreLabel?: Text;
    country?: MedallionCountryCode;
    countryLabel?: Text;
    matchPercent?: Range<0, 100>;
    matchLabel?: Text;
    rating?: Range<0, 10>;
    ratingSource?: MedallionRatingSource;
    ratingLabel?: Text;
    avatarSrc?: ImagePath;
    avatarLabel?: Text;
    awardType?: MedallionAwardType;
    awardVariant?: 'gold' | 'silver';
    awardLabel?: Text;
    topNumber?: Range<1, 10>;
    topLabel?: Text;
    popularLabel?: Text;
    className?: Text;
};
type MedallionSizeName = keyof typeof MEDALLION_SIZE_CODENAME;
type MedallionSize = MedallionSizeName | MedallionSizeCodename;
type MedallionStyleName = keyof typeof MEDALLION_STYLE_CODENAME;
type MedallionStyle = MedallionStyleName | MedallionStyleCodename;
export declare function Medallion(props: MedallionProps): JSX.Element;

// MoreSubscriptions
type MoreSubscriptionsSubscriptionBrand =
    | "ivi"
    | "amediateka"
    | "paramount"
    | "start"
    | "currency_ruble"
    | "tv"
    | "pull"
    | "reposition_ivi"
    | "kinopoisk"
    | "yandexPlus";
type MoreSubscriptionsSubscriptionBadgeStyle = "brand" | "white" | "dark" | "transparent" | "linus" | "azom" | "gwyn" | "danika";
type MoreSubscriptionsSubscriptionStatus = "noStatus" | "active" | "unactive";
type MoreSubscriptionsSubscriptionButtonStyle = "primary" | "player" | "kioshi" | "iekichi";
type MoreSubscriptionsSubscriptionBadgeItem = {
    brand: MoreSubscriptionsSubscriptionBrand;
    style?: MoreSubscriptionsSubscriptionBadgeStyle;
};
type MoreSubscriptionsPosterItem = {
    imageSrc: ImagePath;
    alt?: Text;
};
type MoreSubscriptionsMoreSubscriptionCard = {
    title: Text;
    description: Multiline;
    status?: MoreSubscriptionsSubscriptionStatus;
    statusText?: Text;
    subscriptionBadges?: MoreSubscriptionsSubscriptionBadgeItem[];
    textBadges?: Text[];
    showButton?: boolean;
    buttonText?: Text;
    buttonStyle?: MoreSubscriptionsSubscriptionButtonStyle;
    showPosterBlock?: boolean;
    posters?: MoreSubscriptionsPosterItem[];
};
type MoreSubscriptionsProps = {
    layout?: 'list' | 'carousel';
    promoCards?: SubscriptionPromoCardProps[];
    header?: Text;
    subheader?: Text;
    cards?: MoreSubscriptionsMoreSubscriptionCard[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function MoreSubscriptions(props: MoreSubscriptionsProps): JSX.Element;

// MySubscriptions
type MySubscriptionsSubscriptionBrand =
    | "ivi"
    | "amediateka"
    | "paramount"
    | "start"
    | "currency_ruble"
    | "tv"
    | "pull"
    | "reposition_ivi"
    | "kinopoisk"
    | "yandexPlus";
type MySubscriptionsSubscriptionBadgeStyle = "brand" | "white" | "dark" | "transparent" | "linus" | "azom" | "gwyn" | "danika";
type MySubscriptionsSubscriptionStatus = "noStatus" | "active" | "unactive";
type MySubscriptionsSubscriptionButtonStyle = "primary" | "player" | "kioshi" | "iekichi";
type MySubscriptionsSubscriptionBadgeItem = {
    brand: MySubscriptionsSubscriptionBrand;
    style?: MySubscriptionsSubscriptionBadgeStyle;
};
type MySubscriptionsPosterItem = {
    imageSrc: ImagePath;
    alt?: Text;
};
type MySubscriptionsMySubscriptionCard = {
    title: Text;
    description: Multiline;
    status?: MySubscriptionsSubscriptionStatus;
    statusText?: Text;
    subscriptionBadges?: MySubscriptionsSubscriptionBadgeItem[];
    textBadges?: Text[];
    showButton?: boolean;
    buttonText?: Text;
    buttonStyle?: MySubscriptionsSubscriptionButtonStyle;
    showPosterBlock?: boolean;
    posters?: MySubscriptionsPosterItem[];
};
type MySubscriptionsProps = {
    header?: Text;
    cards?: MySubscriptionsMySubscriptionCard[];
    emptyTitle?: Text;
    emptyDescription?: Multiline;
    emptyButtonText?: Text;
    onEmptyButtonClick?: () => void;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function MySubscriptions(props: MySubscriptionsProps): JSX.Element;

// Navbar
type NavbarSize = 'small' | 'large';
type NavbarStyleCodename = 'qikk' | 'trugu';
type NavbarButtonStyleCodename = 'mox' | 'kark';
type NavbarCloseButtonPosition = 'left' | 'right';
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
    closeButtonPosition?: NavbarCloseButtonPosition;
    className?: Text;
};
type NavbarStyleName = keyof typeof NAVBAR_STYLE_CODENAME;
type NavbarStyle = NavbarStyleName | NavbarStyleCodename;
type NavbarButtonStyleName = keyof typeof BUTTON_STYLE_CODENAME;
type NavbarButtonStyle = NavbarButtonStyleName | NavbarButtonStyleCodename;
export declare function Navbar(props: NavbarProps): JSX.Element;

// OtherIcon
type OtherIconName = "sim_megafon" | "popcorn" | "snowflake" | "avatar_picture" | "book" | "call" | "camera" | "cartoons" | "chat_support" | "christmas_tree" | "christmas_tree_decoration" | "connect" | "crown" | "crown_solid" | "date" | "disable_content" | "disconnect" | "flash_solid" | "gender" | "genres" | "idea" | "ivi_world" | "lightning" | "link" | "location" | "message" | "person_female" | "person_male" | "reposition_ivi" | "reposition_ivi_world" | "snowman" | "sport_combat" | "sport_fitness" | "sport_football" | "tshirt" | "winter_kid" | "year_birth";
type OtherIconSize = 8 | 12 | 16 | 20 | 24 | 32 | 40 | 56 | 64 | 72;
type OtherIconProps = {
    color?: Color;
    name: OtherIconName;
    size?: OtherIconSize;
    className?: Text;
};
export declare function OtherIcon(props: OtherIconProps): JSX.Element;

// PaymentIcon
type PaymentIconPaymentName = "card" | "card_add" | "discount" | "free_traffic" | "gift" | "history" | "history_fill" | "money_questions" | "payment" | "qr_code" | "rent" | "sale" | "security" | "show_all";
type PaymentIconSize = 12 | 16 | 20 | 32 | 40 | 56 | 64 | 72;
type PaymentIconProps = {
    color?: Color;
    name: PaymentIconPaymentName;
    size?: PaymentIconSize;
    className?: Text;
};
export declare function PaymentIcon(props: PaymentIconProps): JSX.Element;

// Player
type PlayerVolumeState = 'off' | 'min' | 'mid' | 'max';
type PlayerVariant = 'default' | 'series' | 'feed';
type PlayerProps = {
    playing?: boolean;
    onPlayingChange?: (playing: boolean) => void;
    onProgressChange?: (progress: number) => void;
    pauseOffscreen?: boolean;
    children?: ReactNode;
    variant?: PlayerVariant;
    videoSrc?: ImagePath;
    posterSrc?: ImagePath;
    progress?: Range<0, 100>;
    volume?: PlayerVolumeState;
    showBackButton?: boolean;
    showVolumeButton?: boolean;
    showBadge?: boolean;
    showProgress?: boolean;
    autoPlay?: boolean;
    loop?: boolean;
    className?: Text;
    onBack?: () => void;
    onVolumeClick?: () => void;
};
export declare function Player(props: PlayerProps): JSX.Element;

// PlayerAndActions
type PlayerAndActionsProps = {
    logoSrc?: ImagePath;
    title?: Text;
    subtitle?: Text;
    text?: Multiline;
    viewsText?: Text;
    playing?: boolean;
    onPlayingChange?: (playing: boolean) => void;
    pinned?: boolean;
    statusBarLayout?: 'default' | 'compact';
    videoSrc?: ImagePath;
    posterSrc?: ImagePath;
    progress?: Range<0, 100>;
    actions?: ('favorite' | 'download' | 'share')[];
    isFavorite?: boolean;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    variant?: 'default' | 'series' | 'feed';
    slides?: { posterSrc: ImagePath; videoSrc?: ImagePath }[];
    activeIndex?: number;
    onSlideChange?: (index: number) => void;
    showBackButton?: boolean;
    showVolumeButton?: boolean;
    showBadge?: boolean;
    autoPlay?: boolean;
    onBack?: () => void;
    onFavoriteClick?: () => void;
    onDownloadClick?: () => void;
    onShareClick?: () => void;
};
export declare function PlayerAndActions(props: PlayerAndActionsProps): JSX.Element;

// PlayerIcon
type PlayerIconPlayerControlName = "play" | "play_outline" | "pause" | "previous" | "backward" | "forward" | "next";
type PlayerIconSize = 12 | 16 | 20 | 32 | 40 | 56 | 72;
type PlayerIconProps = {
    name: PlayerIconPlayerControlName;
    size?: PlayerIconSize;
    className?: Text;
};
export declare function PlayerIcon(props: PlayerIconProps): JSX.Element;

// PlayerSecondaryIcon
type PlayerSecondaryIconPlayerSecondaryName = "airplay" | "airplay_off" | "airplay_on_base" | "chromecast_off" | "chromecast_on" | "fullscreen" | "fullscreen_collapse" | "fullscreen_expand" | "googlecast" | "googlecast_on_base" | "horizontal_orientation_off" | "horizontal_orientation_on" | "locked" | "more_left" | "more_up" | "no_audio" | "no_subtitles" | "picture_in_picture" | "problem" | "series" | "settings" | "speed" | "subtitles" | "subtitles_solid" | "subtitles_12" | "subtitles_16_thin" | "unlocked" | "volume_off" | "volume_min" | "volume_mid" | "volume_mid_16_thin" | "volume_max" | "wide_screen_on" | "wide_screen_off" | "zoom_out_v" | "zoom_out_h" | "zoom_in_v" | "zoom_in_h";
type PlayerSecondaryIconSize = 12 | 16 | 20 | 32;
type PlayerSecondaryIconProps = {
    name: PlayerSecondaryIconPlayerSecondaryName;
    size?: PlayerSecondaryIconSize;
    className?: Text;
};
export declare function PlayerSecondaryIcon(props: PlayerSecondaryIconProps): JSX.Element;

// PopularFilters
type PopularFiltersPopularFilterItem = {
    label: Text;
};
type PopularFiltersProps = {
    header?: Text;
    items?: PopularFiltersPopularFilterItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function PopularFilters(props: PopularFiltersProps): JSX.Element;

// PosterApp
type PosterAppSubscriptionStyle = 'brand' | 'white' | 'dark' | 'transparent' | 'linus' | 'azom' | 'gwyn' | 'danika';
type PosterAppSubscriptionBrand = 'ivi' | 'amediateka' | 'paramount' | 'start' | 'currency_ruble' | 'tv' | 'pull' | 'reposition_ivi' | 'kinopoisk' | 'yandexPlus';
type PosterAppAgeValue = '0+' | '6+' | '12+' | '16+' | '18+';
type PosterAppShape = 'poster' | 'square' | 'ranked';
type PosterAppProps = {
    format?: 'poster' | 'square';
    rank?: Range<1, 10>;
    rankImageSrc?: ImagePath;
    loading?: 'eager' | 'lazy';
    imageSrc: ImagePath;
    alt?: Text;
    width?: number;
    showTextBadge?: boolean;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
    showSubscriptionBadge?: boolean;
    subscriptionBadgeStyle?: PosterAppSubscriptionStyle;
    subscriptionBadgeBrand?: PosterAppSubscriptionBrand;
    showAgeBadge?: boolean;
    ageBadgeValue?: PosterAppAgeValue;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};
export declare function PosterApp(props: PosterAppProps): JSX.Element;

// PosterShelf
type PosterShelfSubscriptionBrand = 'ivi' | 'amediateka' | 'paramount' | 'start' | 'currency_ruble' | 'tv' | 'pull' | 'reposition_ivi' | 'kinopoisk' | 'yandexPlus';
type PosterShelfSubscriptionStyle = 'brand' | 'white' | 'dark' | 'transparent' | 'linus' | 'azom' | 'gwyn' | 'danika';
type PosterShelfAgeValue = '0+' | '6+' | '12+' | '16+' | '18+';
type PosterShelfVariant = 'default' | 'subscription' | 'top10' | 'audio' | 'audioCollection';
type PosterShelfShelfPoster = {
    title?: Text;
    subtitle?: Text;
    duration?: Text;
    collectionImages?: ImagePath[];
    rankImageSrc?: ImagePath;
    alt?: Text;
    onClick?: () => void;
    imageSrc: ImagePath;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
    subscriptionBadgeBrand?: PosterShelfSubscriptionBrand;
    subscriptionBadgeStyle?: PosterShelfSubscriptionStyle;
    ageValue?: PosterShelfAgeValue;
};
type PosterShelfProps = {
    headerImageSrc?: ImagePath;
    variant?: PosterShelfVariant;
    filters?: ReactNode;
    showSeeAll?: boolean;
    onSeeAll?: () => void;
    header?: Text;
    posters?: PosterShelfShelfPoster[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
type PosterShelfSlimBadgeVariant = (typeof SLIM_BADGE_VARIANTS)[number];
export declare function PosterShelf(props: PosterShelfProps): JSX.Element;

// PosterUprightBlock
type PosterUprightBlockStatus = 'default' | 'collection';
type PosterUprightBlockPlatform = 'web' | 'app';
type PosterUprightBlockProps = {
    loading?: 'eager' | 'lazy';
    firstName?: Text;
    lastName?: Text;
    role?: Text;
    photoUrl?: ImagePath;
    status?: PosterUprightBlockStatus;
    photo?: boolean;
    platform?: PosterUprightBlockPlatform;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};
export declare function PosterUprightBlock(props: PosterUprightBlockProps): JSX.Element;

// ProfileFooter
type ProfileFooterProps = {
    label?: Text;
    iconSrc?: ImagePath;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function ProfileFooter(props: ProfileFooterProps): JSX.Element;

// ProfileHeader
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
export declare function ProfileHeader(props: ProfileHeaderProps): JSX.Element;

// ProfileMenu
type ProfileMenuItem = {
    title: Text;
    iconSrc: ImagePath;
};
type ProfileMenuProps = {
    items?: ProfileMenuItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function ProfileMenu(props: ProfileMenuProps): JSX.Element;

// ProfilePromos
type ProfilePromosProfilePromoItem = {
    header: Text;
    subheader?: Text;
    backgroundImage?: ImagePath;
    hasIcon?: boolean;
    iconSrc?: ImagePath;
    textBadge?: Text;
};
type ProfilePromosProps = {
    items?: ProfilePromosProfilePromoItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function ProfilePromos(props: ProfilePromosProps): JSX.Element;

// PromoCard
type PromoCardVariant = 'content' | 'editorial' | 'live';
type PromoCardDensity = 'feed' | 'slider';
type PromoCardProps = {
    title?: Text;
    imageSrc?: ImagePath;
    logoSrc?: ImagePath;
    text?: Multiline;
    variant?: PromoCardVariant;
    badgeText?: Text;
    actionTitle?: Text;
    href?: Text;
    onClick?: () => void;
    enabled?: boolean;
    loading?: 'eager' | 'lazy';
    density?: PromoCardDensity;
    textColor?: Color;
    className?: Text;
};
export declare function PromoCard(props: PromoCardProps): JSX.Element;

// PromoSlider
type PromoSliderPromoSlide = {
    variant?: 'content' | 'editorial' | 'live';
    showButton?: boolean;
    id: Text;
    image: ImagePath;
    logo: ImagePath;
    title: Text;
    synopsis: Multiline;
    link: Text;
    buttonText?: Text;
    badge?: Text;
    synopsisColor?: Color;
};
type PromoSliderProps = {
    slides: PromoSliderPromoSlide[];
};
export declare function PromoSlider(props: PromoSliderProps): JSX.Element;

// PurchaseGroup
type PurchaseGroupPurchaseOption = {
    title: Text;
    caption?: Text;
    price: Text;
};
type PurchaseGroupProps = {
    title?: Text;
    subtitle?: Multiline;
    icon?: 'purchase' | 'rent';
    options?: PurchaseGroupPurchaseOption[];
};
export declare function PurchaseGroup(props: PurchaseGroupProps): JSX.Element;

// QualityIcon
type QualityIconQualityName = "5_1" | "720" | "1080" | "3d" | "4k" | "dolby_atmos" | "dolby" | "hd" | "hdr10" | "hdr10plus" | "hdr";
type QualityIconSize = 32 | 56;
type QualityIconProps = {
    name: QualityIconQualityName;
    size?: QualityIconSize;
    className?: Text;
};
export declare function QualityIcon(props: QualityIconProps): JSX.Element;

// QuickActionGrid
type QuickActionGridQuickActionItem = {
    title?: Text;
    subtitle?: Text;
    assetType?: 'empty' | 'vector' | 'raster';
    imageSrc?: ImagePath;
    imageAlt?: Text;
    state?: 'idle' | 'pressed' | 'disabled';
};
type QuickActionGridProps = {
    title?: Text;
    featured?: ReactNode;
    featuredItem?: QuickActionGridQuickActionItem;
    items?: QuickActionGridQuickActionItem[];
    layout?: 'mosaic' | 'columns';
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    backgroundColor?: Color;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
    children?: ReactNode;
};
export declare function QuickActionGrid(props: QuickActionGridProps): JSX.Element;

// QuickActionPlank
type QuickActionPlankAssetType = 'empty' | 'vector' | 'raster';
type QuickActionPlankState = 'idle' | 'pressed' | 'disabled';
type QuickActionPlankProps = {
    title?: Text;
    subtitle?: Text;
    assetType?: QuickActionPlankAssetType;
    icon?: ReactNode;
    imageSrc?: ImagePath;
    imageAlt?: Text;
    state?: QuickActionPlankState;
    onClick?: () => void;
    fullWidth?: boolean;
    className?: Text;
};
export declare function QuickActionPlank(props: QuickActionPlankProps): JSX.Element;

// RatingBlock
type RatingBlockContent = 'spectacularity' | 'spectacularity + rate' | 'rate' | 'newRate';
type RatingBlockTypeCodename = 'samotis' | 'pirpuis' | 'torraum' | 'drossyis';
type RatingBlockStyleCodename = 'marlin' | 'adrian' | 'kai' | 'tad';
type RatingBlockProps = {
    content?: RatingBlockContent;
    type?: RatingBlockType;
    style?: RatingBlockStyle;
    rating?: number;
    spectacularity?: number;
    rateCount?: number;
    onRate?: () => void;
    className?: Text;
};
type RatingBlockTypeName = keyof typeof RATING_BLOCK_TYPE_CODENAME;
type RatingBlockType = RatingBlockTypeName | RatingBlockTypeCodename;
type RatingBlockStyleName = keyof typeof RATING_BLOCK_STYLE_CODENAME;
type RatingBlockStyle = RatingBlockStyleName | RatingBlockStyleCodename;
export declare function RatingBlock(props: RatingBlockProps): JSX.Element;

// RatingPlate
type RatingPlateSizeCodename = 'ash' | 'wyrms' | 'fiery' | 'rigid';
type RatingPlateSource = 'ivi' | 'kinopoisk' | 'imdb';
type RatingPlateProps = {
    size?: RatingPlateSize;
    source?: RatingPlateSource;
    rating: number;
    className?: Text;
};
type RatingPlateSizeName = keyof typeof RATING_PLATE_SIZE_CODENAME;
type RatingPlateSize = RatingPlateSizeName | RatingPlateSizeCodename;
export declare function RatingPlate(props: RatingPlateProps): JSX.Element;

// RatingSection
type RatingSectionProps = {
    layout?: 'default' | 'detail';
    onRate?: () => void;
    rating?: number;
    spectacularity?: number;
    content?: 'spectacularity' | 'spectacularity + rate' | 'rate' | 'newRate';
};
export declare function RatingSection(props: RatingSectionProps): JSX.Element;

// RecommendationFeedback
type RecommendationFeedbackValue = 'positive' | 'negative';
type RecommendationFeedbackProps = {
    title?: Text;
    text?: Text;
    imageSrc?: ImagePath;
    value?: RecommendationFeedbackValue | null;
    onChange?: (value: RecommendationFeedbackValue) => void;
    inProgress?: boolean;
    isValid?: boolean;
    errorText?: Multiline;
    enabled?: boolean;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};
export declare function RecommendationFeedback(props: RecommendationFeedbackProps): JSX.Element;

// ScrollableTabs
type ScrollableTabsSize = 'small' | 'large';
type ScrollableTabsTabExtraColor = 'default' | 'green';
type ScrollableTabsTabItem = {
    id: Text;
    title: Text;
    subscription?: Text;
    extra?: Text;
    extraColor?: ScrollableTabsTabExtraColor;
    disabled?: boolean;
    panelId?: Text;
};
type ScrollableTabsProps = {
    tabs: ScrollableTabsTabItem[];
    size?: ScrollableTabsSize;
    activeIndex?: number;
    defaultActiveIndex?: number;
    onTabClick?: (index: number) => void;
    showArrows?: boolean;
    ariaLabel?: Text;
    id?: Text;
};
type ScrollableTabsTabItemStandaloneProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'title' | 'style'> & {
    title: Text;
    subscription?: Text;
    extra?: Text;
    extraColor?: ScrollableTabsTabExtraColor;
    active?: boolean;
    disabled?: boolean;
    size?: ScrollableTabsSize;
};
export declare function ScrollableTabs(props: ScrollableTabsProps): JSX.Element;

// SearchPanel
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
export declare function SearchPanel(props: SearchPanelProps): JSX.Element;

// SearchPromptCard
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
type SearchPromptCardPreviewPrompt = { title: Text; genre?: ComponentProps<typeof GenreIcon>['name'] };
export declare function SearchPromptCard(props: SearchPromptCardProps): JSX.Element;

// SeasonsAndEpisodes
type SeasonsAndEpisodesSeasonTab = {
    id: Text;
    title: Text;
};
type SeasonsAndEpisodesEpisode = {
    posterUrl: ImagePath;
    title: Text;
    duration: Text;
    isCurrent?: boolean;
};
type SeasonsAndEpisodesProps = {
    layout?: 'default' | 'detail';
    onSeasonChange?: (index: number) => void;
    notificationText?: Text;
    onNotify?: () => void;
    seasons?: SeasonsAndEpisodesSeasonTab[];
    activeIndex?: number;
    episodes?: SeasonsAndEpisodesEpisode[];
};
export declare function SeasonsAndEpisodes(props: SeasonsAndEpisodesProps): JSX.Element;

// Section
type SectionSidePadding = "Default" | "None" | "Escape";
type SectionBackground = "Transparent" | "Primary" | "Secondary";
type SectionGap = "None" | "Joined" | "Tight" | "Small" | "Medium" | "Wide";
type SectionProps = {
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: SectionSidePadding;
    background?: SectionBackground;
    backgroundColor?: Color;
    gap?: SectionGap;
    className?: Text;
    ariaLabelledBy?: Text;
    children?: ReactNode;
};
export declare function Section(props: SectionProps): JSX.Element;

// SegmentControl
type SegmentControlSegmentItem = {
    label: Text;
};
type SegmentControlProps = {
    items?: SegmentControlSegmentItem[];
    value?: number;
    defaultValue?: number;
    onChange?: (index: number) => void;
    ariaLabel?: Text;
};
export declare function SegmentControl(props: SegmentControlProps): JSX.Element;

// Series
type SeriesTypeCodename = 'trailer' | 'series' | 'horizontalPoster' | 'horizontalPosterGak' | 'horizontalPosterKis' | 'horizontalPosterFeed';
type SeriesBadgeVariant = 'success' | 'brand' | 'error' | 'info' | 'kids' | 'promoText' | 'neutral' | 'dark' | 'successText' | 'beirut' | 'madrid' | 'hanoi' | 'alexandria' | 'york' | 'rome' | 'dublin' | 'osaka' | 'shendi';
type SeriesProps = {
    newLabel?: Text;
    onClick?: () => void;
    loading?: 'eager' | 'lazy';
    type?: SeriesType;
    posterUrl: ImagePath;
    title: Text;
    duration?: Text;
    description?: Multiline;
    badge?: Text;
    badgeVariant?: SeriesBadgeVariant;
    quality?: Text;
    isFree?: boolean;
    isCurrent?: boolean;
    isLocked?: boolean;
    progress?: Range<0, 100>;
    seasonInfo?: Text;
    remainingTime?: Text;
    subtitlesLang?: Text;
    hasSubtitles?: boolean;
    className?: Text;
    overlayDate?: DateString;
    overlayTime?: Text;
    subtitle?: Text;
    showTextBadge?: boolean;
    showCloseCircle?: boolean;
    showContentActions?: boolean;
    onCloseClick?: () => void;
    onContentActionsClick?: () => void;
};
type SeriesTypeName = keyof typeof SERIES_TYPE_CODENAME;
type SeriesType = SeriesTypeName | SeriesTypeCodename;
export declare function Series(props: SeriesProps): JSX.Element;

// SeriesDownloadHeader
type SeriesDownloadHeaderSeasonChip = {
    id: Text;
    label: Text;
};
type SeriesDownloadHeaderProps = {
    layout?: 'compact' | 'settings';
    seriesTitle?: Text;
    settingsLabel?: Text;
    description?: Multiline;
    onSettingsClick?: () => void;
    onSeasonChange?: (index: number) => void;
    title?: Text;
    subtitle?: Text;
    showChevron?: boolean;
    seasons?: SeriesDownloadHeaderSeasonChip[];
    activeIndex?: number;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
export declare function SeriesDownloadHeader(props: SeriesDownloadHeaderProps): JSX.Element;

// SeriesMaterials
type SeriesMaterialsMaterial = {
    posterUrl: ImagePath;
    title: Text;
    duration: Text;
};
type SeriesMaterialsProps = {
    layout?: 'default' | 'detail';
    header?: Text;
    materials?: SeriesMaterialsMaterial[];
};
export declare function SeriesMaterials(props: SeriesMaterialsProps): JSX.Element;

// SeriesMetadataAndCta
type SeriesMetadataAndCtaProps = {
    title?: Text;
    titleImageSrc?: ImagePath;
    overline?: Text;
    rating?: Text;
    matchPercent?: Range<0, 100>;
    meta?: Text[];
    genres?: Text[];
    description?: Multiline;
    ctaTitle?: Text;
    ctaSubtitle?: Text;
    onPlay?: () => void;
    layout?: 'default' | 'detail';
};
export declare function SeriesMetadataAndCta(props: SeriesMetadataAndCtaProps): JSX.Element;

// SharingIcon
type SharingIconSharingName = "subscription_member" | "join" | "invitation";
type SharingIconSize = 16 | 20 | 32 | 40 | 56 | 64 | 72;
type SharingIconProps = {
    name: SharingIconSharingName;
    size?: SharingIconSize;
    className?: Text;
};
export declare function SharingIcon(props: SharingIconProps): JSX.Element;

// Sheet
type SheetProps = {
    top?: ReactNode;
    children?: ReactNode;
};
export declare function Sheet(props: SheetProps): JSX.Element;

// ShortsFeed
type ShortsFeedSlide = {
    id: Text;
    posterSrc: ImagePath;
    videoSrc?: ImagePath;
    alt: Text;
    title: Text;
    meta?: Text;
    badgeText?: Text;
    description?: Multiline;
    ctaTitle?: Text;
    ctaSubtitle?: Text;
    likesText?: Text;
    commentsText?: Text;
};
type ShortsFeedProps = {
    slides?: ShortsFeedSlide[];
    activeIndex?: Range<0, 99>;
    onSlideChange?: (index: number) => void;
    tabs?: Text[];
    activeTabIndex?: Range<0, 3>;
    onTabChange?: (index: number) => void;
    isLiked?: boolean;
    onLikeToggle?: (value: boolean) => void;
    onCommentsClick?: (index: number) => void;
    onShare?: (index: number) => void;
    onFavoriteToggle?: (value: boolean) => void;
    onCtaClick?: (index: number) => void;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
};
export declare function ShortsFeed(props: ShortsFeedProps): JSX.Element;

// SimilarContent
type SimilarContentPosterItem = {
    imageSrc: ImagePath;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
};
type SimilarContentProps = {
    layout?: 'default' | 'detail';
    header?: Text;
    posters?: SimilarContentPosterItem[];
};
export declare function SimilarContent(props: SimilarContentProps): JSX.Element;

// SimpleTile
type SimpleTileContentTypeIconName =
    | 'magnet'
    | 'balloon'
    | 'puzzle'
    | 'blinking_eyes'
    | 'unicorn'
    | 'meteorite'
    | 'matchstick'
    | 'happy_face'
    | 'whirlpool'
    | 'cookie'
    | 'cherry'
    | 'medal'
    | 'parchment'
    | 'oscar'
    | 'wreath_duo';
type SimpleTileVariant = 'default' | 'feed';
type SimpleTileStatus = 'idle' | 'selected';
type SimpleTileProps = {
    variant?: SimpleTileVariant;
    emphasis?: 'default' | 'outlined';
    label: Text;
    status?: SimpleTileStatus;
    showIcon?: boolean;
    iconName?: SimpleTileContentTypeIconName;
    iconSrc?: ImagePath;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};
export declare function SimpleTile(props: SimpleTileProps): JSX.Element;

// SlidePoints
type SlidePointsProps = {
    count: Range<0, 50>;
    activeIndex?: Range<0, 50>;
    onChange?: (index: number) => void;
    disabled?: boolean;
    label?: Text;
};
type SlidePointsPointState = 'active' | 'idle';
export declare function SlidePoints(props: SlidePointsProps): JSX.Element;

// SliderButton
type SliderButtonProps = {
    composition?: 'switch' | 'fixed';
    title?: Text;
    subtitle?: Text;
    progress?: Range<0, 100>;
    defaultProgress?: Range<0, 100>;
    onProgressChange?: (progress: number) => void;
    onComplete?: () => void;
    disabled?: boolean;
    readOnly?: boolean;
    ariaLabel?: Text;
    className?: Text;
};
export declare function SliderButton(props: SliderButtonProps): JSX.Element;

// SlimPosterBlock
type SlimPosterBlockType =
    | 'poster'
    | 'posterAlt'
    | 'teaserPoster'
    | 'collection'
    | 'miniPromo'
    | 'plate'
    | 'horizontalPosterAlt'
    | 'seriesAlt'
    | 'audio';
type SlimPosterBlockSubtitleVariant = 'default' | 'paid' | 'subscription' | 'collection';
type SlimPosterBlockHasIconType = 'none' | 'genre' | 'person' | 'collection' | 'horizontalPoster';
type SlimPosterBlockSubscriptionBadgeType = 'ivi' | 'currency_ruble';
type SlimPosterBlockCardType = Exclude<SlimPosterBlockType, 'audio'>;
type SlimPosterBlockPosterType = 'poster' | 'posterAlt' | 'teaserPoster';
type SlimPosterBlockProps = {
    collectionLayout?: 'horizontal' | 'stacked';
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
    loading?: 'eager' | 'lazy';
    type?: SlimPosterBlockType;
    posterImage?: ImagePath;
    title?: Text;
    subtitle?: Text;
    textBadge?: Text;
    textBadgeVariant?: TextBadgeVariant;
    auxTextBadge?: Text;
    auxTextBadgeVariant?: TextBadgeVariant;
    subtitleVariant?: SlimPosterBlockSubtitleVariant;
    subscriptionBadge?: SlimPosterBlockSubscriptionBadgeType;
    hasIcon?: SlimPosterBlockHasIconType;
    genre?: GenreName;
    iconSrc?: ImagePath;
    lockedOverlay?: boolean;
    dislikeOverlay?: boolean;
    stub?: boolean;
    plateContent?: 'posters' | 'icon';
    plateImages?: ImagePath[];
    episodeNumber?: Text;
    duration?: Text;
    scalable?: boolean;
    className?: Text;
};
export declare function SlimPosterBlock(props: SlimPosterBlockProps): JSX.Element;

// StatusBar
type StatusBarLayout = 'default' | 'compact';
type StatusBarSurface = 'opaque' | 'transparent';
type StatusBarProps = {
    layout?: StatusBarLayout;
    surface?: StatusBarSurface;
    imageSrc?: ImagePath;
};
export declare function StatusBar(props: StatusBarProps): JSX.Element;

// Sticky
type StickySide = 'top' | 'bottom';
type StickyProps = {
    side?: StickySide;
    zIndex?: number;
    children?: ReactNode;
    htmlChildren?: ReactNode;
    disableBodyPadding?: boolean;
    stackChildren?: boolean;
    childZIndexStart?: number;
    childZIndexStep?: number;
};
type StickyPaddingEntry = {
    value: Text;
    priority: Text;
    variableValue: Text;
    variablePriority: Text;
    base: number;
    applied: Text;
    layers: Map<object, number>;
};
export declare function Sticky(props: StickyProps): JSX.Element;

// StorageUsageBar
type StorageUsageBarStorageTone = 'occupied' | 'ivi' | 'free';
type StorageUsageBarStorageSegment = {
    label: Text;
    value: number;
    tone?: StorageUsageBarStorageTone;
};
type StorageUsageBarProps = {
    segments?: StorageUsageBarStorageSegment[];
    occupied?: number;
    ivi?: number;
    free?: number;
    showLegend?: boolean;
    occupiedLabel?: Text;
    iviLabel?: Text;
    freeLabel?: Text;
    className?: Text;
};
export declare function StorageUsageBar(props: StorageUsageBarProps): JSX.Element;

// SubscriptionBadge
type SubscriptionBadgeBadgeStyleCodename = 'linus' | 'azom' | 'gwyn' | 'danika';
type SubscriptionBadgeBadgeSizeCodename = 'azom' | 'alors' | 'okita' | 'rasro' | 'shutu' | 'zellu';
type SubscriptionBadgeBadgeBrand =
    | 'ivi'
    | 'amediateka'
    | 'paramount'
    | 'start'
    | 'currency_ruble'
    | 'tv'
    | 'pull'
    | 'reposition_ivi'
    | 'kinopoisk'
    | 'yandexPlus';
type SubscriptionBadgeProps = {
    imageSrc?: ImagePath;
    imageAlt?: Text;
    style?: SubscriptionBadgeBadgeStyle;
    size?: SubscriptionBadgeBadgeSize;
    brand?: SubscriptionBadgeBadgeBrand;
    className?: Text;
};
type SubscriptionBadgeBadgeStyleName = keyof typeof BADGE_STYLE_CODENAME;
type SubscriptionBadgeBadgeStyle = SubscriptionBadgeBadgeStyleName | SubscriptionBadgeBadgeStyleCodename;
type SubscriptionBadgeBadgeSizeName = keyof typeof BADGE_SIZE_CODENAME;
type SubscriptionBadgeBadgeSize = SubscriptionBadgeBadgeSizeName | SubscriptionBadgeBadgeSizeCodename;
export declare function SubscriptionBadge(props: SubscriptionBadgeProps): JSX.Element;

// SubscriptionCard
type SubscriptionCardSubscriptionBadgeItem = {
    brand: "ivi" | "amediateka" | "paramount" | "start" | "currency_ruble" | "tv" | "pull" | "reposition_ivi" | "kinopoisk" | "yandexPlus";
    style?: "brand" | "white" | "dark" | "transparent" | "linus" | "azom" | "gwyn" | "danika";
};
type SubscriptionCardStatusType = "noStatus" | "active" | "unactive";
type SubscriptionCardAvailabilityType = "available" | "unavailable";
type SubscriptionCardPosterItem = {
    imageSrc: ImagePath;
    alt?: Text;
};
type SubscriptionCardProps = {
    title: Text;
    description: Multiline;
    status?: SubscriptionCardStatusType;
    availability?: SubscriptionCardAvailabilityType;
    statusText?: Text;
    showPosterBlock?: boolean;
    posters?: SubscriptionCardPosterItem[];
    showSubscriptionBadges?: boolean;
    subscriptionBadges?: SubscriptionCardSubscriptionBadgeItem[];
    showTextBadges?: boolean;
    textBadges?: Text[];
    showButton?: boolean;
    buttonText?: Text;
    buttonStyle?: "primary" | "player" | "kioshi" | "iekichi";
    showSecondButton?: boolean;
    secondButtonText?: Text;
    onButtonClick?: () => void;
    onSecondButtonClick?: () => void;
    className?: Text;
};
export declare function SubscriptionCard(props: SubscriptionCardProps): JSX.Element;

// SubscriptionHero
type SubscriptionHeroBadgeBrand =
    | 'ivi'
    | 'amediateka'
    | 'paramount'
    | 'start'
    | 'currency_ruble'
    | 'tv'
    | 'pull'
    | 'reposition_ivi'
    | 'kinopoisk'
    | 'yandexPlus';
type SubscriptionHeroBadgeStyle = 'brand' | 'white' | 'dark' | 'transparent' | 'linus' | 'azom' | 'gwyn' | 'danika';
type SubscriptionHeroHeroPoster = {
    imageSrc: ImagePath;
    alt?: Text;
};
type SubscriptionHeroProps = {
    title?: Text;
    brand?: SubscriptionHeroBadgeBrand;
    badgeStyle?: SubscriptionHeroBadgeStyle;
    showLogo?: boolean;
    layout?: 'fan' | 'single' | 'titleOnly';
    posters?: SubscriptionHeroHeroPoster[];
    artworkMode?: 'plain' | 'figmaFan';
    glowImageSrc?: ImagePath;
    showNavigation?: boolean;
    onBackClick?: () => void;
    className?: Text;
};
type SubscriptionHeroPosterPosition = 'farLeft' | 'farRight' | 'nearLeft' | 'nearRight' | 'centerPoster';
export declare function SubscriptionHero(props: SubscriptionHeroProps): JSX.Element;

// SubscriptionPack
type SubscriptionPackStyle = 'base' | 'sale' | 'success' | 'billing' | 'frozen';
type SubscriptionPackProps = {
    price?: Text;
    meta?: Text;
    subtitle?: Multiline;
    outlined?: boolean;
    style?: SubscriptionPackStyle;
    status?: 'selected' | 'unselected';
    defaultSelected?: boolean;
    state?: 'idle' | 'pressed';
    statusText?: Text;
    hasInfoBadge?: boolean;
    hasMeta?: boolean;
    hasSecondaryText?: boolean;
    onSelect?: (selected: boolean) => void;
    onInfoClick?: () => void;
    disabled?: boolean;
    className?: Text;
};
export declare function SubscriptionPack(props: SubscriptionPackProps): JSX.Element;

// SubscriptionPlanPicker
type SubscriptionPlanPickerSubscriptionPlanOption = Omit<SubscriptionPackProps, 'status' | 'defaultSelected' | 'onSelect' | 'className'> & {
    id: Text;
    actionText: Text;
    paymentText?: Text;
};
type SubscriptionPlanPickerProps = {
    plans?: SubscriptionPlanPickerSubscriptionPlanOption[];
    value?: Text;
    defaultValue?: Text;
    onChange?: (id: string) => void;
    onContinue?: (id: string) => void;
    paymentText?: Text;
    showAction?: boolean;
    disabled?: boolean;
    loading?: boolean;
    className?: Text;
};
export declare function SubscriptionPlanPicker(props: SubscriptionPlanPickerProps): JSX.Element;

// SubscriptionPromoCard
type SubscriptionPromoCardBadgeBrand =
    | 'ivi'
    | 'amediateka'
    | 'paramount'
    | 'start'
    | 'currency_ruble'
    | 'tv'
    | 'pull'
    | 'reposition_ivi'
    | 'kinopoisk'
    | 'yandexPlus';
type SubscriptionPromoCardPromoPoster = {
    imageSrc: ImagePath;
    alt?: Text;
};
type SubscriptionPromoCardProps = {
    loading?: 'eager' | 'lazy';
    title?: Text;
    subtitle?: Multiline;
    mediaType?: 'posters' | 'image' | 'none';
    posters?: SubscriptionPromoCardPromoPoster[];
    imageSrc?: ImagePath;
    imageAlt?: Text;
    brand?: SubscriptionPromoCardBadgeBrand;
    extraBrand?: SubscriptionPromoCardBadgeBrand;
    subscriptionLogo?: ReactNode;
    extraSubscriptionLogo?: ReactNode;
    hasButton?: boolean;
    buttonText?: Text;
    buttonSize?: 24 | 32;
    state?: 'idle' | 'pressed' | 'disabled';
    onClick?: () => void;
    onButtonClick?: () => void;
    className?: Text;
};
export declare function SubscriptionPromoCard(props: SubscriptionPromoCardProps): JSX.Element;

// Switcher
type SwitcherProps = {
    ariaLabel: Text;
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
    className?: Text;
};
export declare function Switcher(props: SwitcherProps): JSX.Element;

// SymbolIcon
type SymbolIconSymbolName = "add" | "bug_report" | "close" | "close_bold" | "download_simple" | "error" | "error_solid" | "pause" | "pause_downloading" | "paywall" | "round_play" | "round_remove" | "selected" | "success" | "success_fill" | "success_solid" | "success_round" | "stop_loading" | "warning" | "warning_blank" | "warning_filled" | "age_limit_00" | "age_limit_06" | "age_limit_12" | "age_limit_16" | "check" | "no";
type SymbolIconSize = 8 | 12 | 16 | 20 | 32 | 40 | 56 | 72;
type SymbolIconProps = {
    color?: Color;
    name: SymbolIconSymbolName;
    size?: SymbolIconSize;
    className?: Text;
};
export declare function SymbolIcon(props: SymbolIconProps): JSX.Element;

// TabBarApp
type TabBarAppGenreIconName = ComponentProps<typeof GenreIcon>['name'];
type TabBarAppDefaultIconName = ComponentProps<typeof DefaultIcon>['name'];
type TabBarAppItem = {
    icon: Text;
    iconSrc?: ImagePath;
    iconType?: Text;
    label: Text;
    href?: Text;
    isWide?: boolean;
};
type TabBarAppPlayer = {
    title: Text;
    subtitle?: Text;
    imageSrc?: ImagePath;
    playing?: boolean;
    progress?: Range<0, 100>;
    inProgress?: boolean;
    enabled?: boolean;
    onPlayingChange?: (playing: boolean) => void;
    onClick?: () => void;
};
type TabBarAppProps = {
    hrefs?: (string | undefined)[];
    variant?: 'default' | 'withPlayer' | 'indicatorOnly';
    player?: TabBarAppPlayer;
    /* @deprecated Both values use the shared app geometry and scroll behavior. Omit on pages. */
    layout?: 'adaptive' | 'fixed';
    onItemClick?: (index: number) => void;
    /* @deprecated Use hrefs. Existing item icons, labels and widths are ignored so all screens share the app navigation. */
    items?: TabBarAppItem[];
    activeIndex?: number;
    showGradient?: boolean;
    animateOnScroll?: boolean;
    collapseDistance?: number;
    compactItemWidth?: number;
    parentBottomPadding?: number;
};
export declare function TabBarApp(props: TabBarAppProps): JSX.Element;

// TextArea
type TextAreaProps = {
    value?: Multiline;
    defaultValue?: Multiline;
    onChange?: (value: string) => void;
    placeholder?: Text;
    state?: 'inactive' | 'active' | 'disabled';
    caption?: Multiline;
    hasCaption?: boolean;
    onSubmit?: (value: string) => void;
    disabled?: boolean;
    readOnly?: boolean;
    submitAriaLabel?: Text;
    ariaLabel?: Text;
    className?: Text;
    textareaProps?: Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'defaultValue' | 'onChange' | 'placeholder' | 'disabled' | 'readOnly' | 'className' | 'style' | 'children' | 'rows'>;
};
export declare function TextArea(props: TextAreaProps): JSX.Element;

// TextBadge
type TextBadgeAppearance = 'solid' | 'text' | 'promo';
type TextBadgeSize = 'small' | 'klemud' | 'medium' | 'large';
type TextBadgeColor = 'success' | 'brand' | 'error' | 'info' | 'kids' | 'promoText' | 'neutral' | 'dark' | 'successText' | 'plate' | 'selected';
type TextBadgeCodename = 'beirut' | 'madrid' | 'hanoi' | 'alexandria' | 'york' | 'rome' | 'dublin' | 'osaka' | 'shendi' | 'sofia' | 'rolin';
type TextBadgeVariant = TextBadgeColor | TextBadgeCodename;
type TextBadgeProps = {
    appearance?: TextBadgeAppearance;
    decoration?: 'none' | 'laurel';
    icon?: ReactNode;
    label?: Text;
    children?: ReactNode;
    size?: TextBadgeSize;
    variant?: TextBadgeVariant;
    hasShadow?: boolean;
    hasIcon?: boolean;
    className?: Text;
    rounding?: 'base' | 'square';
    paddingX?: 'base' | 'narrow';
};
export declare function TextBadge(props: TextBadgeProps): JSX.Element;

// Tile
type TileTypeCodename = 'compact' | 'regular' | 'tornor';
type TileProps = {
    type?: TileType;
    contentType?: 'avatar' | 'icon';
    title?: Text;
    avatarLetter?: Text;
    avatarColor?: Color;
    avatarImage?: ImagePath;
    genre?: GenreName;
    iconSrc?: ImagePath;
    showNotification?: boolean;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};
type TileTypeName = keyof typeof TILE_TYPE_CODENAME;
type TileType = TileTypeName | TileTypeCodename;
export declare function Tile(props: TileProps): JSX.Element;

// UserReview
type UserReviewReviewVote = 'like' | 'dislike' | null;
type UserReviewType = 'quote' | 'comment' | 'critique';
type UserReviewState = 'idle' | 'hovered' | 'pressed';
type UserReviewImage = {
    id: Text;
    src: ImagePath;
    alt?: Text;
};
type UserReviewProps = {
    type?: UserReviewType;
    state?: UserReviewState;
    author?: Text;
    description?: Multiline;
    title?: Text;
    date?: DateString;
    hasDate?: boolean;
    hasQuotes?: boolean;
    hasScore?: boolean;
    hasStatus?: boolean;
    score?: number | string;
    moderationText?: Text;
    quoteImageSrc?: ImagePath;
    width?: number;
    className?: Text;
    onLike?: () => void;
    onDislike?: () => void;
    vote?: UserReviewReviewVote;
    defaultVote?: UserReviewReviewVote;
    onVoteChange?: (vote: UserReviewReviewVote) => void;
    enabled?: boolean;
    authorName?: Text;
    text?: Multiline;
    authorRole?: Text;
    rating?: number;
    statusText?: Text;
    itemTitle?: Text;
    avatarUrl?: ImagePath;
    images?: UserReviewImage[];
};
export declare function UserReview(props: UserReviewProps): JSX.Element;

// Widget
type WidgetButtonStyle = ComponentProps<typeof Button>['style'] | 'Primary' | 'Secondary';
type WidgetButtonConfig = {
    label?: Text;
    variant?: WidgetButtonStyle;
    disabled?: boolean;
    onClick?: () => void;
};
type WidgetConfig = {
    title?: Text;
    subtitle?: Multiline;
    accentColor?: Color;
    button?: WidgetButtonConfig;
};
type WidgetProps = {
    title?: Text;
    subtitle?: Multiline;
    accentColor?: Color;
    buttonLabel?: Text;
    buttonVariant?: WidgetButtonStyle;
    buttonDisabled?: boolean;
    config?: WidgetConfig;
    userId?: string | number;
    onAction?: (payload: { userId?: string | number; action: Text; ts: number }) => void;
    children?: ReactNode;
};
export declare function Widget(props: WidgetProps): JSX.Element;
