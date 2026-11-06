import React, { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { Widget } from '@ds/components/Widget';

/**
 * ## Page: Cancel discount
 *
 * Шаг 5 из 7 сценария отмены: причина «Дорого». Одно предложение скидки с чёткой датой окончания.
 */
export default function CancelDiscountScreen() {
    const [applied, setApplied] = useState(false);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    onBackClick={() => window.history.back()}
                />
            </Sticky>

            <Section spacingTop={2} spacingBottom={2}>
                <BlockHeader header="Оставайтесь с Иви" size="page" arrowMode="none" />
            </Section>

            <Widget
                title="3 месяца за 199 ₽"
                subtitle="Вместо 399 ₽ в месяц. Дальше обычная цена"
                buttonLabel={applied ? 'Скидка применена' : 'Получить скидку'}
                buttonVariant="Primary"
                buttonDisabled={applied}
                onAction={() => setApplied(true)}
            >
                Предложение действует до 12 октября
            </Widget>

            <Sticky side="bottom">
                <Section spacingTop={4} spacingBottom={4}>
                    <Button
                        style="player"
                        size={48}
                        fullWidth
                        label="Всё равно отменить"
                        href="./cancel_confirm"
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { CancelDiscountScreen };
