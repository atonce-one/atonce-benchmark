import type { ComponentProps } from 'react';
import { Button } from './Button';
import { DefaultIcon } from './DefaultIcon';
import { PlayerIcon } from './PlayerIcon';
import type { ComponentVariants, PropMeta } from './types';

type CardActionsSize = 'small' | 'medium' | 'large';

type ActionType = 'favorite' | 'download' | 'share' | 'play';

type CardActionsProps = {
    playing?: boolean;
    onPlayClick?: () => void;
    layout?: 'default' | 'docked' | 'vertical';
    size?: CardActionsSize;
    actions?: ActionType[];
    isFavorite?: boolean;
    onFavoriteClick?: () => void;
    onDownloadClick?: () => void;
    onShareClick?: () => void;
};

type ButtonProps = ComponentProps<typeof Button>;

const SIZE_CONFIG: Record<CardActionsSize, { iconSize: 16 | 20 | 32; buttonSize: 24 | 32 | 40; assetSize: ButtonProps['assetSize'] }> = {
    small: { iconSize: 16, buttonSize: 24, assetSize: 'small' },
    medium: { iconSize: 20, buttonSize: 32, assetSize: 'medium' },
    large: { iconSize: 32, buttonSize: 40, assetSize: 'xlarge' },
};

const SIZE_CLASS: Record<CardActionsSize, string> = {
    small: 'h-9 px-4 gap-5 rounded-b-md',
    medium: 'h-11 px-6 gap-7 rounded-b-lg',
    large: 'h-14 px-6 gap-8 rounded-b-card-actions-large',
};

const DOCKED_SIZE_CLASS: Record<CardActionsSize, string> = {
    small: 'h-9 px-4 gap-5 rounded-b-md',
    medium: 'h-11 px-card-actions-docked-x gap-4 rounded-b-md',
    large: 'h-14 px-6 gap-8 rounded-b-md',
};

/**
 * Part, not a section. A horizontal bar of favorite, download and share on a poster; not a playback row and not one button.
 * Dock it to the edge of a poster. Do not confuse it with player controls or with a single Button.
 * Copy one of these:
 * - Medium — <CardActions />.
 * - Small — <CardActions size="small" />.
 * - Large · favorite active — <CardActions size="large" isFavorite />.
 * - Docked — <CardActions layout="docked" />.
 * - Favorite + share — <CardActions actions={['favorite', 'share']} />.
 * - Vertical · playing — <CardActions layout="vertical" actions={['favorite', 'share', 'play']} isFavorite playing />.
 * @labels ivi, component
 */
const CardActions = ({
    layout = 'default',
    playing = false,
    onPlayClick,
    size = 'medium',
    actions = ['favorite', 'download', 'share'],
    isFavorite = false,
    onFavoriteClick,
    onDownloadClick,
    onShareClick,
}: CardActionsProps) => {
    if (layout === 'vertical') {
        return (
            <div className="flex flex-col items-center gap-3">
                {actions.map((action) => {
                    const buttonProps: ButtonProps = {
                        style: action === 'play' ? 'primary' : 'playerBlur',
                        size: 48,
                        iconMode: 'onlyIcon',
                        paddingX: 'empty',
                        assetSize: 'medium',
                        ariaLabel:
                            action === 'play' ? (playing ? 'Пауза' : 'Смотреть')
                            : action === 'favorite' ? (isFavorite ? 'Убрать из избранного' : 'В избранное')
                            : action === 'share' ? 'Поделиться'
                            : 'Скачать',
                        ariaPressed: action === 'favorite' ? isFavorite : undefined,
                        onClick: action === 'play' ? onPlayClick : action === 'favorite' ? onFavoriteClick : action === 'share' ? onShareClick : onDownloadClick,
                        icon:
                            action === 'play' ? (
                                <PlayerIcon name={playing ? 'pause' : 'play'} size={16} />
                            ) : (
                                <DefaultIcon name={action === 'favorite' && isFavorite ? 'favorite_remove' : action} size={16} />
                            ),
                    };
                    return <Button key={action} {...buttonProps} />;
                })}
            </div>
        );
    }

    const config = SIZE_CONFIG[size];

    const handleClick = (action: ActionType) => {
        switch (action) {
            case 'play':
                onPlayClick?.();
                break;
            case 'favorite':
                onFavoriteClick?.();
                break;
            case 'download':
                onDownloadClick?.();
                break;
            case 'share':
                onShareClick?.();
                break;
        }
    };

    const renderAction = (action: ActionType) => {
        const iconName = action === 'favorite' && isFavorite ? 'favorite_remove' : action;
        return (
            <Button
                key={action}
                style="tertiary"
                size={config.buttonSize}
                iconMode="onlyIcon"
                paddingX="empty"
                assetSize={config.assetSize}
                ariaLabel={action === 'favorite' ? (isFavorite ? 'Убрать из избранного' : 'В избранное') : action === 'download' ? 'Скачать' : 'Поделиться'}
                onClick={() => handleClick(action)}
                icon={
                    action === 'play' ? (
                        <PlayerIcon name={playing ? 'pause' : 'play'} size={config.iconSize} />
                    ) : (
                        <DefaultIcon
                            name={iconName as 'favorite' | 'favorite_remove' | 'download' | 'share'}
                            size={config.iconSize}
                            color="currentColor"
                            className={action === 'favorite' && isFavorite ? 'text-surface-brand-primary' : 'text-icon-base-primary'}
                        />
                    )
                }
            />
        );
    };

    return (
        <div
            className={[
                'box-border inline-flex items-center justify-center bg-card-actions-gradient',
                layout === 'docked' ? DOCKED_SIZE_CLASS[size] : SIZE_CLASS[size],
            ].join(' ')}
        >
            {actions.map(renderAction)}
        </div>
    );
};

export const cardActionsMeta = {
    onPlayClick: { hidden: true },
    onFavoriteClick: { hidden: true },
    onDownloadClick: { hidden: true },
    onShareClick: { hidden: true },
} satisfies PropMeta<CardActionsProps>;

export const cardActionsVariants = [
    { name: 'Medium', element: <CardActions /> },
    { name: 'Small', element: <CardActions size="small" /> },
    { name: 'Large · favorite active', element: <CardActions size="large" isFavorite /> },
    { name: 'Docked', element: <CardActions layout="docked" /> },
    { name: 'Favorite + share', element: <CardActions actions={['favorite', 'share']} /> },
    { name: 'Vertical · playing', element: <CardActions layout="vertical" actions={['favorite', 'share', 'play']} isFavorite playing /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-6">
        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-normal font-medium text-text-base-tertiary">Sizes</span>
            <div className="flex flex-wrap items-center gap-4">
                <CardActions size="small" />
                <CardActions size="medium" />
                <CardActions size="medium" layout="docked" />
                <CardActions size="large" />
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-normal font-medium text-text-base-tertiary">Favorite active</span>
            <div className="flex flex-wrap items-center gap-4">
                <CardActions isFavorite />
                <CardActions size="large" isFavorite />
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-normal font-medium text-text-base-tertiary">Action subsets</span>
            <div className="flex flex-wrap items-center gap-4">
                <CardActions actions={['favorite', 'share']} />
                <CardActions actions={['download']} />
                <CardActions actions={['favorite']} isFavorite />
            </div>
        </div>
        <div className="flex gap-6">
            <CardActions layout="vertical" actions={['favorite', 'share', 'play']} />
            <CardActions layout="vertical" actions={['favorite', 'share', 'play']} isFavorite playing />
        </div>
    </div>
);

export { CardActions };
export { Preview as CardActionsPreview };
