import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { SubscriptionBadge } from '@ds/components/SubscriptionBadge';

function FinomIviOfferScreen() {
    return (
        <>
            <Sticky side="top" disableBodyPadding>
                <Navbar showStatusBar surface="transparent" showNavigation={false} />
            </Sticky>

            <div
                role="img"
                aria-label="Подписка Иви и карта Finom со скидкой −50%"
                className="relative isolate aspect-392/320 w-full overflow-hidden bg-surface-brand-dark"
            >
                <div className="absolute -left-1/4 -top-1/4 aspect-square w-3/4 rounded-full bg-surface-brand-primary opacity-80 blur-poster-ambient" aria-hidden="true" />
                <div className="absolute -right-1/4 top-1/4 aspect-square w-2/3 rounded-full bg-surface-kids-primary opacity-60 blur-poster-ambient" aria-hidden="true" />
                <div className="absolute left-1/4 top-1/3 aspect-square w-1/2 rounded-full bg-surface-promo-primary opacity-30 blur-poster-ambient" aria-hidden="true" />

                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 pt-12" aria-hidden="true">
                    <div className="rotate-4 rounded-md bg-surface-promo-primary px-4 py-1 shadow-button-promo">
                        <span className="font-sans text-title-xl font-bold text-text-inverse-primary">−50%</span>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="-rotate-10">
                            <SubscriptionBadge brand="ivi" style="azom" size="azom" />
                        </div>
                        <span className="font-sans text-title-m font-bold text-text-base-primary">+</span>
                        <div className="flex rotate-4 flex-col gap-6 rounded-lg border border-border-overlay-medium bg-surface-base-weak-elevated px-4 py-3 shadow-poster-stack">
                            <div className="flex items-center gap-8">
                                <span className="font-sans text-body-l font-bold text-text-base-primary">Finom</span>
                                <span className="text-text-base-secondary">
                                    <PaymentIcon name="card" size={20} />
                                </span>
                            </div>
                            <span className="font-sans text-caption font-medium text-text-base-secondary">•••• 2050</span>
                        </div>
                    </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-surface-base-page to-transparent" aria-hidden="true" />
            </div>

            <Section gap="Tight" spacingBottom={2}>
                <BlockHeader header="Иви за полцены с картой Finom" size="page" arrowMode="none" />
                <div className="flex items-center gap-3">
                    <span className="shrink-0 text-text-base-primary" aria-hidden="true">
                        <PaymentIcon name="discount" size={20} />
                    </span>
                    <BlockHeader header="Скидка 50% на месяц или год подписки" size="elsys" arrowMode="none" />
                </div>
                <div className="flex items-center gap-3">
                    <span className="shrink-0 text-text-base-primary" aria-hidden="true">
                        <PaymentIcon name="card" size={20} />
                    </span>
                    <BlockHeader header="Скидка действует при оплате картой Finom" size="elsys" arrowMode="none" />
                </div>
                <BlockHeader header="Подробные условия акции" size="elsys" arrowMode="outsideTitle" arrowDirection="right" fullWidth onClick={() => {}} />
            </Section>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={4} spacingBottom={4}>
                    <Button style="primary" size={48} fullWidth label="Оформить со скидкой" href="./finom_ivi_checkout" />
                    <Button style="player" size={48} fullWidth label="Не сейчас" onClick={() => window.history.back()} />
                </Section>
            </Sticky>
        </>
    );
}

export { FinomIviOfferScreen };
