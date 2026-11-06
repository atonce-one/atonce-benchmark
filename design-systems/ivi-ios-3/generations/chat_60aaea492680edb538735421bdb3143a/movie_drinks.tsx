import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { CandidateDrinkPairingShelf } from './components/CandidateDrinkPairingShelf';

const NBSP = '\u00A0';

const formatPrice = (value: number): string =>
    String(value).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP) + NBSP + '₽';

const FILTER_TYPES: string[] = ['all', 'wine', 'beer', 'strong', 'sparkling'];

const DRINKS: Record<string, { price: number; type: string }> = {
    nero: { price: 1290, type: 'wine' },
    marsala: { price: 1190, type: 'wine' },
    grappa: { price: 2390, type: 'strong' },
    champagne: { price: 4290, type: 'sparkling' },
    prosecco: { price: 990, type: 'sparkling' },
    ipa: { price: 290, type: 'beer' },
    hibiki: { price: 6990, type: 'strong' },
};

function MovieDrinksScreen() {
    const [filterIndex, setFilterIndex] = useState(0);
    const [cart, setCart] = useState<Record<string, number>>({});

    const isVisible = (id: string) => filterIndex === 0 || DRINKS[id].type === FILTER_TYPES[filterIndex];
    const qty = (id: string) => cart[id] ?? 0;
    const setQty = (id: string, quantity: number) =>
        setCart((prev) => ({ ...prev, [id]: Math.max(0, quantity) }));

    const count = Object.values(cart).reduce((sum, n) => sum + n, 0);
    const total = Object.entries(cart).reduce((sum, [id, n]) => sum + (DRINKS[id]?.price ?? 0) * n, 0);
    const checkoutLabel =
        count > 0
            ? `Оформить заказ · ${count}${NBSP}шт · ${formatPrice(total)}`
            : 'Оформить заказ';

    const godfatherItems = [
        { id: 'nero', name: 'Неро д’Авола, Сицилия', meta: `0,75${NBSP}л · 13,5%`, price: formatPrice(DRINKS.nero.price), imageSrc: '', quantity: qty('nero') },
        { id: 'marsala', name: 'Марсала Superiore', meta: `0,75${NBSP}л · 18%`, price: formatPrice(DRINKS.marsala.price), imageSrc: '', quantity: qty('marsala') },
        { id: 'grappa', name: 'Граппа Riserva', meta: `0,5${NBSP}л · 40%`, price: formatPrice(DRINKS.grappa.price), imageSrc: '', quantity: qty('grappa') },
    ].filter((item) => isVisible(item.id));

    const inceptionItems = [
        { id: 'champagne', name: 'Шампанское Brut', meta: `0,75${NBSP}л · 12%`, price: formatPrice(DRINKS.champagne.price), imageSrc: '', quantity: qty('champagne') },
        { id: 'prosecco', name: 'Просекко Extra Dry', meta: `0,75${NBSP}л · 11%`, price: formatPrice(DRINKS.prosecco.price), imageSrc: '', quantity: qty('prosecco') },
        { id: 'ipa', name: 'Крафтовый IPA', meta: `0,5${NBSP}л · 6,5%`, price: formatPrice(DRINKS.ipa.price), imageSrc: '', quantity: qty('ipa') },
        { id: 'hibiki', name: 'Японский виски Hibiki', meta: `0,7${NBSP}л · 43%`, price: formatPrice(DRINKS.hibiki.price), imageSrc: '', quantity: qty('hibiki') },
    ].filter((item) => isVisible(item.id));

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <Navbar
                    showStatusBar
                    surface="opaque"
                    size="large"
                    style="trugu"
                    titleSize="pageLarge"
                    showTitle
                    title="Напитки к фильму"
                    showBackButton
                    spacingBottom={2}
                />
            </Sticky>

            <CategoryTabs
                spacingTop={2}
                spacingBottom={4}
                onItemClick={(index) => setFilterIndex(index)}
                items={[
                    { label: 'Все', status: filterIndex === 0 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Вино', status: filterIndex === 1 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Пиво', status: filterIndex === 2 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Крепкое', status: filterIndex === 3 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Игристое', status: filterIndex === 4 ? 'selected' : 'idle', showIcon: false },
                ]}
            />

            <CandidateDrinkPairingShelf
                spacingTop={2}
                spacingBottom={6}
                title="К «Крёстному отцу»"
                subtitle="Драма · 1972"
                filmPosterSrc="/api/v0/assets/by-global-id/gid_asset_911a9bf932084f38b0976a46dc4f0581/content"
                items={godfatherItems}
                onQuantityChange={setQty}
            />

            <CandidateDrinkPairingShelf
                spacingTop={2}
                spacingBottom={6}
                title="К «Началу»"
                subtitle="Фантастика · 2010"
                filmPosterSrc="/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content"
                items={inceptionItems}
                onQuantityChange={setQty}
            />

            <Section spacingTop={2} spacingBottom={6}>
                <BlockHeader
                    header={`Продажа алкоголя лицам старше 18${NBSP}лет. Чрезмерное употребление вредит здоровью`}
                    size="group"
                    arrowMode="none"
                />
            </Section>

            <Sticky side="bottom">
                <Section spacingTop={4} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label={checkoutLabel}
                        disabled={count === 0}
                        onClick={() => undefined}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export default MovieDrinksScreen;
export { MovieDrinksScreen };
