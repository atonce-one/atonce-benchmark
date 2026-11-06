import React, { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { CheckOption } from '@ds/components/CheckOption';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

const reasons: { label: string; next: string }[] = [
    { label: 'Дорого', next: 'cancel_discount' },
    { label: 'Мало времени смотреть', next: 'cancel_pause' },
    { label: 'Не нашёл, что посмотреть', next: 'cancel_picks' },
    { label: 'Технические проблемы', next: 'cancel_support' },
    { label: 'Другое', next: 'cancel_losses' },
];

/**
 * ## Page: Cancel reason
 *
 * Шаг 1 сценария удержания: одна причина отмены, от неё зависит следующий экран.
 */
export default function CancelReasonScreen() {
    const [selected, setSelected] = useState<number | null>(null);

    const navigate = (pageId: string) => {
        // Заглушка навигации: хост подменяет переход на нужный экран.
        console.log('navigate', pageId);
    };

    const handleContinue = () => {
        if (selected === null) return;
        navigate(reasons[selected].next);
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="transparent"
                    showBackButton={false}
                    showExtraButton
                    extraButtonIcon="close"
                    onExtraClick={() => navigate('subscription')}
                />
            </Sticky>

            <Section gap="Small" spacingTop={2} spacingBottom={4}>
                <BlockHeader
                    header="Почему вы хотите отменить подписку?"
                    subheader="Ответ поможет нам предложить подходящий вариант"
                    size="page"
                    composition="chep"
                    arrowMode="none"
                />
            </Section>

            <Section gap="Tight" spacingBottom={8}>
                {reasons.map((reason, index) => (
                    <CheckOption
                        key={reason.label}
                        label={reason.label}
                        checked={selected === index}
                        onChange={(checked) => setSelected(checked ? index : null)}
                    />
                ))}
            </Section>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={2} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Остаться с Иви"
                        onClick={() => navigate('subscription')}
                    />
                    <Button
                        style="player"
                        size={48}
                        fullWidth
                        label="Продолжить"
                        disabled={selected === null}
                        onClick={handleContinue}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { CancelReasonScreen };
