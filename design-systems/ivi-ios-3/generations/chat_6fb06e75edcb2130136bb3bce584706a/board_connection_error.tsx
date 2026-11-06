import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Board connection error
 *
 * Холст доски, к которой не удалось подключиться: приглушённые превью макетов под скримом,
 * сообщение об ошибке по центру и кнопка Retry.
 */
export default function BoardConnectionErrorScreen() {
    const [pressed, setPressed] = useState(false);

    const handleRetry = () => {
        setPressed(true);
        window.setTimeout(() => setPressed(false), 400);
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Доска" />
            </Sticky>

            <Section spacingTop={4} spacingBottom={8} className="relative">
                <div className="flex flex-col gap-4" aria-hidden="true">
                    <div className="grid grid-cols-4 gap-2">
                        <div className="h-20 rounded-md bg-surface-base-plate flex flex-col items-center justify-center gap-1">
                            <span className="text-callout font-bold text-text-base-primary">$500.00</span>
                            <span className="text-micro text-text-base-tertiary">Оплата</span>
                        </div>
                        <div className="h-20 rounded-md bg-surface-base-plate flex flex-col items-center justify-center gap-1">
                            <span className="text-callout font-bold text-text-base-primary">$500.00</span>
                            <span className="text-micro text-text-base-tertiary">Карта</span>
                        </div>
                        <div className="h-20 rounded-md bg-surface-base-plate flex flex-col items-center justify-center gap-1">
                            <span className="text-callout font-bold text-text-base-primary">$500.00</span>
                            <span className="text-micro text-text-base-tertiary">Подтверждение</span>
                        </div>
                        <div className="h-20 rounded-md bg-surface-success-transparent24 flex flex-col items-center justify-center gap-1">
                            <span className="text-callout font-bold text-text-success-primary">$500.00</span>
                            <span className="text-micro text-text-success-soft">Успешно</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                        <div className="h-20 rounded-md bg-surface-base-plate flex flex-col items-center justify-center gap-1">
                            <span className="text-callout font-bold text-text-base-primary">$500.00</span>
                            <span className="text-micro text-text-base-tertiary">Оплата</span>
                        </div>
                        <div className="h-20 rounded-md bg-surface-base-plate flex flex-col items-center justify-center gap-1">
                            <span className="text-callout font-bold text-text-base-primary">$500.00</span>
                            <span className="text-micro text-text-base-tertiary">Карта</span>
                        </div>
                        <div className="h-20 rounded-md bg-surface-base-plate flex flex-col items-center justify-center gap-1">
                            <span className="text-callout font-bold text-text-base-primary">$500.00</span>
                            <span className="text-micro text-text-base-tertiary">Подтверждение</span>
                        </div>
                        <div className="h-20 rounded-md bg-surface-success-transparent24 flex flex-col items-center justify-center gap-1">
                            <span className="text-callout font-bold text-text-success-primary">$500.00</span>
                            <span className="text-micro text-text-success-soft">Успешно</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                        <img className="h-12 w-full rounded-sm object-cover" src="/api/v0/assets/by-global-id/gid_asset_792f37a860d14da3aa7081bc86568bf7/content" alt="Превью веб-страницы маркетплейса" />
                        <img className="h-12 w-full rounded-sm object-cover" src="/api/v0/assets/by-global-id/gid_asset_cd6f4b5eb5054df0b20a6cf185545f6c/content" alt="Превью каталога маркетплейса" />
                        <img className="h-12 w-full rounded-sm object-cover" src="/api/v0/assets/by-global-id/gid_asset_792f37a860d14da3aa7081bc86568bf7/content" alt="Превью карточки товара маркетплейса" />
                        <img className="h-12 w-full rounded-sm object-cover" src="/api/v0/assets/by-global-id/gid_asset_cd6f4b5eb5054df0b20a6cf185545f6c/content" alt="Превью корзины маркетплейса" />
                    </div>
                </div>

                <div className="absolute inset-0 bg-scrim-base-soft flex flex-col items-center justify-center px-4 text-center" role="alert">
                    <div className="flex flex-col items-center gap-4 rounded-md bg-surface-base-plate px-4 py-6">
                        <BlockHeader header="Expanse could not join the board: could not reach the board server" size="section" />
                        <Button label="Retry" style="primary" size={48} state={pressed ? 'pressed' : 'idle'} onClick={handleRetry} />
                    </div>
                </div>
            </Section>
        </>
    );
}

export { BoardConnectionErrorScreen };
