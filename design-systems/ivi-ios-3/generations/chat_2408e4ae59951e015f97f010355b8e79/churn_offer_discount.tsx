import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { TextBadge } from '@ds/components/TextBadge';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Churn · Step 3 — Personal discount
 *
 * Churn flow step 3 of 7 for viewers who chose «Слишком дорого»: a personal 50% renewal discount.
 * One primary button accepts the offer; «Нет, спасибо» moves to the next offer.
 */
function ChurnOfferDiscountScreen() {
    const profileName = 'Анна';
    const goToNextOffer = () => {
        window.location.hash = 'churn_offer_next';
    };

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <Navbar
                    showStatusBar
                    title="Шаг 3 из 7"
                    showTitle
                    showBackButton
                    showCloseButton
                    closeButtonPosition="right"
                    onBackClick={() => window.history.back()}
                    onCloseClick={() => window.history.back()}
                />
            </Sticky>
            <Section sidePadding="Default" spacingTop={4} spacingBottom={0} gap="None">
                <img
                    className="w-full rounded-lg object-cover"
                    src="/api/v0/assets/by-global-id/gid_asset_3b9bec4d073349909e561919aa44473d/content"
                    alt="Скидка 50 % на подписку Иви"
                />
            </Section>
            <Section sidePadding="Default" spacingTop={6} spacingBottom={0} gap="Small">
                <TextBadge appearance="promo" size="medium" label="Только для вас" />
                <h1 className="font-sans font-bold text-title-m text-text-base-primary">
                    {`${profileName}, останьтесь за 199\u00A0₽ в\u00A0месяц`}
                </h1>
                <p className="font-sans font-regular text-body text-text-base-secondary">
                    {'Скидка 50\u00A0% на\u00A03\u00A0месяца. Потом 399\u00A0₽ в\u00A0месяц, отменить можно в\u00A0любой момент'}
                </p>
            </Section>
            <Section sidePadding="Default" spacingTop={8} spacingBottom={8} gap="Tight">
                <Button style="primary" size={56} fullWidth label="Забрать скидку" />
                <Button style="tertiary" size={56} fullWidth label="Нет, спасибо" onClick={goToNextOffer} />
            </Section>
        </>
    );
}

export { ChurnOfferDiscountScreen };
