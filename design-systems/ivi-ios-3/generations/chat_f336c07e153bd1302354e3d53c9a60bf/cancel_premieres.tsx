import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Cancel subscription · step 3 of 7 — upcoming premieres
 *
 * Retention step for the reason «Нечего смотреть»: one shelf of premieres for the next 30 days,
 * one primary reminder button and a visible secondary «Продолжить отмену». No tab bar.
 */
function CancelPremieresScreen() {
    const [reminded, setReminded] = useState(false);
    return (
        <>
            <Sticky side="top" zIndex={20}>
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showBackButton
                    backButtonText="Назад"
                    onBackClick={() => window.history.back()}
                />
            </Sticky>
            <Section spacingTop={4} spacingBottom={6} gap="Tight">
                <span className="text-caption font-medium text-text-base-secondary">Шаг 3 из 7</span>
                <h1 className="text-title-m font-bold text-text-base-primary">Скоро на Иви — для вас</h1>
                <p className="text-body text-text-base-secondary">
                    Напомним в&nbsp;день выхода, чтобы вы ничего не&nbsp;пропустили.
                </p>
            </Section>
            <PosterShelf
                variant="default"
                header="Премьеры ближайших 30 дней"
                spacingTop={0}
                spacingBottom={8}
                posters={[{ imageSrc: "/api/v0/assets/scopes/base/01b9ff31-7b1dd31e-ivi-ios-3/by-global-id/gid_asset_606b7ee6d31b477389a49c8cd0e722d7/content", alt: "Далёкий город 2", textBadgeText: "с 14 ноября", textBadgeVariant: "hanoi", ageValue: "16+" }, { imageSrc: "/api/v0/assets/scopes/base/01b9ff31-7b1dd31e-ivi-ios-3/by-global-id/gid_asset_519541c55773480db30e05c67806cb94/content", alt: "Партизаны", textBadgeText: "с 19 ноября", textBadgeVariant: "hanoi", ageValue: "18+" }, { imageSrc: "/api/v0/assets/scopes/base/01b9ff31-7b1dd31e-ivi-ios-3/by-global-id/gid_asset_c32637e936b542769f81514dae6f2549/content", alt: "Первый отдел", textBadgeText: "с 22 ноября", textBadgeVariant: "hanoi", ageValue: "16+" }, { imageSrc: "/api/v0/assets/scopes/base/01b9ff31-7b1dd31e-ivi-ios-3/by-global-id/gid_asset_78e9dce0660342538a75767850bae2d4/content", alt: "Премьера Иви", textBadgeText: "с 28 ноября", textBadgeVariant: "hanoi", ageValue: "12+" }, { imageSrc: "/api/v0/assets/scopes/base/01b9ff31-7b1dd31e-ivi-ios-3/by-global-id/gid_asset_cdc34aeec1154fc480d6d32fd8279b23/content", alt: "Премьера Иви", textBadgeText: "с 5 декабря", textBadgeVariant: "hanoi", ageValue: "16+" }]}
            />
            <Section spacingTop={0} spacingBottom={8} gap="Small">
                <Button
                    style="primary"
                    size={56}
                    fullWidth
                    label={reminded ? 'Напомним о премьере' : 'Напомнить о премьере'}
                    state={reminded ? 'disabled' : 'idle'}
                    onClick={() => setReminded(true)}
                />
                <Button style="secondaryOverlay" size={56} fullWidth label="Продолжить отмену" />
            </Section>
        </>
    );
}

export { CancelPremieresScreen };
