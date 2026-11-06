import { Artwork } from '@ds/components/Artwork';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Payment success
 *
 * Подтверждение успешной оплаты подписки Иви: галочка, заголовок, строка пояснения,
 * три строки деталей платежа и одна кнопка внизу.
 */
function PaymentSuccessScreen() {
    const handleClose = () => {};
    const handleStartWatching = () => {};

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="transparent"
                    showBackButton={false}
                    showExtraButton
                    extraButtonIcon="close"
                    onExtraClick={handleClose}
                />
            </Sticky>

            <Artwork
                imageSrc="/api/v0/assets/by-global-id/gid_asset_8f47e4d76e674c79a80a0e9cc9a08a8f/content"
                alt="Галочка успешной оплаты"
                frame="mark"
                spacingTop={4}
                spacingBottom={2}
            />

            <Section gap="Tight" spacingBottom={6}>
                <BlockHeader header="Оплата прошла успешно" size="page" arrowMode="none" />
                <BlockHeader header={'Подписка Иви активна до\u00A012\u00A0июля'} size="elsys" arrowMode="none" />
            </Section>

            <CellGroup sidePadding="Default">
                <Cell
                    title="Подписка"
                    iconSize={20}
                    leftSide={<PaymentIcon name="payment" size={20} />}
                    meta={'Иви, 1\u00A0месяц'}
                    actionType="empty"
                />
                <Cell
                    title="Сумма"
                    iconSize={20}
                    leftSide={<PaymentIcon name="payment" size={20} />}
                    meta={'399\u00A0₽'}
                    actionType="empty"
                />
                <Cell
                    title="Карта"
                    iconSize={20}
                    leftSide={<PaymentIcon name="payment" size={20} />}
                    meta="··· 4790"
                    actionType="empty"
                />
            </CellGroup>

            <Sticky side="bottom">
                <Section spacingTop={2} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Начать смотреть"
                        onClick={handleStartWatching}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { PaymentSuccessScreen };
