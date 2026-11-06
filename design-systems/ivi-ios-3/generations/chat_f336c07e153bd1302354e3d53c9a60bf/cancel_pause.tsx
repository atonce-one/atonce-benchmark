import { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Cancel subscription · step 5 of 7 · pause
 *
 * Retention step: offer to freeze the subscription for 1, 2 or 3 months instead of cancelling.
 * One choice list, two facts, one primary button and a quiet "cancel anyway".
 */
function CancelPauseScreen() {
    const [months, setMonths] = useState(1);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showBackButton
                    backButtonText="Назад"
                    onBackClick={() => window.history.back()}
                />
            </Sticky>

            <Section spacingTop={4} spacingBottom={6} gap="Tight">
                <p className="text-callout font-medium text-text-base-tertiary">{'Шаг\u00a05 из\u00a07'}</p>
                <h1 className="text-title-s font-bold text-text-base-primary">{'Возьмите паузу вместо отмены'}</h1>
                <p className="text-body text-text-base-secondary">{'Если сейчас мало времени, подписку можно заморозить и\u00a0вернуться позже'}</p>
            </Section>

            <Section sidePadding="None" spacingTop={0} spacingBottom={0} gap="Joined">
                <CellGroup title="Срок паузы" spacingTop={0} spacingBottom={0}>
                    <button type="button" className="w-full text-left" aria-pressed={months === 1} onClick={() => setMonths(1)}>
                        <Cell
                            title={'1\u00a0месяц'}
                            subtitle={'Подписка включится 18\u00a0июля'}
                            actionType="empty"
                            trailingView={months === 1 ? <SymbolIcon name="selected" size={20} /> : undefined}
                            hasDivider
                        />
                    </button>
                    <button type="button" className="w-full text-left" aria-pressed={months === 2} onClick={() => setMonths(2)}>
                        <Cell
                            title={'2\u00a0месяца'}
                            subtitle={'Подписка включится 18\u00a0августа'}
                            actionType="empty"
                            trailingView={months === 2 ? <SymbolIcon name="selected" size={20} /> : undefined}
                            hasDivider
                        />
                    </button>
                    <button type="button" className="w-full text-left" aria-pressed={months === 3} onClick={() => setMonths(3)}>
                        <Cell
                            title={'3\u00a0месяца'}
                            subtitle={'Подписка включится 18\u00a0сентября'}
                            actionType="empty"
                            trailingView={months === 3 ? <SymbolIcon name="selected" size={20} /> : undefined}
                        />
                    </button>
                </CellGroup>

                <CellGroup spacingTop={4} spacingBottom={0}>
                    <Cell
                        title="История и избранное сохранятся"
                        subtitle="Продолжите смотреть с того же места"
                        actionType="empty"
                        iconSize={20}
                        leftSide={<DefaultIcon name="favorite" size={20} />}
                        hasDivider
                    />
                    <Cell
                        title="Деньги не списываются"
                        subtitle={'После паузы подписка включится сама — 399\u00a0₽ в\u00a0месяц'}
                        subtitleLines="two"
                        actionType="empty"
                        iconSize={20}
                        leftSide={<PaymentIcon name="card" size={20} />}
                    />
                </CellGroup>
            </Section>

            <Section spacingTop={8} spacingBottom={8} gap="Small">
                <Button style="primary" size={56} fullWidth label="Поставить на паузу" />
                <Button style="tertiarySubtle" size={56} fullWidth label="Всё равно отменить" />
            </Section>
        </>
    );
}

export { CancelPauseScreen };
