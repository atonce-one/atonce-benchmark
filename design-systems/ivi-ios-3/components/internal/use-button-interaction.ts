import { useEffect, useRef } from 'react';
import type { HTMLAttributes } from 'react';

/** Makes a non-button element (a tile, a poster) behave like a button: role, focus, Enter / Space. */
export const useButtonInteraction = ({
    onClick,
    disabled = false,
    ariaLabel,
    pressed,
}: {
    onClick?: () => void;
    disabled?: boolean;
    ariaLabel?: string;
    pressed?: boolean;
}): HTMLAttributes<HTMLDivElement> => {
    const spacePressed = useRef(false);
    useEffect(() => {
        if (disabled || !onClick) spacePressed.current = false;
    }, [disabled, onClick]);
    if (!onClick) return {};
    return {
        className:
            'cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-text-base-primary aria-disabled:cursor-default aria-disabled:opacity-48',
        role: 'button',
        tabIndex: disabled ? -1 : 0,
        'aria-label': ariaLabel,
        'aria-pressed': pressed,
        'aria-disabled': disabled || undefined,
        onClick: (event) => {
            if (disabled) {
                event.preventDefault();
                return;
            }
            onClick();
        },
        onKeyDown: (event) => {
            if (event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' ')) return;
            event.preventDefault();
            if (disabled || event.repeat) return;
            if (event.key === 'Enter') onClick();
            else spacePressed.current = true;
        },
        onKeyUp: (event) => {
            if (event.target !== event.currentTarget || event.key !== ' ') return;
            event.preventDefault();
            const activate = spacePressed.current;
            spacePressed.current = false;
            if (activate && !disabled) onClick();
        },
        onBlur: () => {
            spacePressed.current = false;
        },
    };
};
