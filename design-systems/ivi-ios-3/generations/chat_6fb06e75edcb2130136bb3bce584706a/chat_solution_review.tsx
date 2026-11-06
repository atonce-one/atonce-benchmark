import { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { TextArea } from '@ds/components/TextArea';

/**
 * ## Page: Chat solution review
 *
 * A chat thread: a centred timestamp, an outgoing message with four screen previews and a
 * caption pill, and a long incoming review on a plate. The message field is pinned to the bottom.
 */
function ChatSolutionReview() {
    const [message, setMessage] = useState('');

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation showBackButton showTitle title="Чат" />
            </Sticky>

            <Section spacingTop={4} spacingBottom={0} gap="Small">
                <p className="text-center font-sans text-footnote font-regular text-text-base-tertiary">Today 10:24 AM</p>
            </Section>

            <Section spacingTop={3} spacingBottom={0} gap="Tight">
                <div className="flex justify-end gap-1.5" aria-label="Превью экранов «Приоритетный доступ»">
                    <div className="flex aspect-1/2 w-18 flex-col gap-1 rounded-md bg-surface-base-weak-elevated p-1.5">
                        <span className="font-sans text-nano font-bold text-text-base-primary">{'Приоритетный доступ'}</span>
                        <span className="font-sans text-nano font-regular text-text-base-tertiary">{'Новые квартиры раньше всех'}</span>
                        <div className="h-8 rounded-sm bg-surface-base-selected" />
                        <div className="mt-auto h-3 rounded-full bg-surface-brand-primary" />
                    </div>
                    <div className="flex aspect-1/2 w-18 flex-col gap-1 rounded-md bg-surface-base-weak-elevated p-1.5">
                        <span className="font-sans text-nano font-bold text-text-base-primary">{'Лента'}</span>
                        <div className="h-6 rounded-sm bg-surface-base-selected" />
                        <span className="font-sans text-nano font-regular text-text-base-tertiary">{'Откликнуться можете только вы'}</span>
                        <div className="h-6 rounded-sm bg-surface-base-selected" />
                    </div>
                    <div className="flex aspect-1/2 w-18 flex-col gap-1 rounded-md bg-surface-base-weak-elevated p-1.5">
                        <span className="font-sans text-nano font-bold text-text-base-primary">{'Объявление'}</span>
                        <div className="h-10 rounded-sm bg-surface-base-selected" />
                        <span className="font-sans text-nano font-regular text-text-promo-primary">{'Осталось 15\u00a0мин'}</span>
                        <div className="mt-auto h-3 rounded-full bg-surface-brand-primary" />
                    </div>
                    <div className="flex aspect-1/2 w-18 flex-col gap-1 rounded-md bg-surface-base-weak-elevated p-1.5">
                        <span className="font-sans text-nano font-bold text-text-base-primary">{'Подписка'}</span>
                        <span className="font-sans text-nano font-regular text-text-base-tertiary">{'Только собственники'}</span>
                        <div className="h-4 rounded-sm bg-surface-base-selected" />
                        <div className="mt-auto h-3 rounded-full bg-surface-success-primary" />
                    </div>
                </div>
                <div className="flex justify-end">
                    <Button label="вот его решение" style="primary" size={40} rounding="pill" />
                </div>
            </Section>

            <Section spacingTop={4} spacingBottom={6}>
                <div className="flex justify-start pr-10">
                    <div className="flex flex-col gap-3 rounded-lg bg-surface-base-plate p-4 font-sans text-body-relaxed font-regular text-text-base-primary">
                        <p>{'Направление попал: не\u00a0фейки и\u00a0не\u00a0умные пуши, а\u00a0доступ до\u00a0общей витрины плюс флоу, не\u00a0слайд с\u00a0рекомендацией. Для твоего теста это уже зачёт по\u00a0ставке.'}</p>
                        <p>{'Минус, из-за которого я\u00a0бы не\u00a0поставил полный балл: окно 15\u00a0минут. В\u00a0дампе живое окно час–два (68% заявок в\u00a0120\u00a0мин, после двух часов просмотр почти мёртвый, риелторы и\u00a0телега продают именно это). 15\u00a0минут\u00a0— это гонка с\u00a0пушем, а\u00a0не\u00a0слой «до\u00a0витрины», который уже покупают.'}</p>
                        <p>{'Ещё смешал ставки: «только собственники»\u00a0— это трек фейков, не\u00a0скорость. В\u00a0фиде «откликнуться можете только вы» и\u00a0сразу «3\u00a0отклика» спорят друг с\u00a0другом. Цена подписки нигде не\u00a0звучит, CTA «включить», не\u00a0«оплатить».'}</p>
                        <p>{'Итого: проблему прочитал, v1\u00a0собрал, но\u00a0число и\u00a0продуктовую механику подкрутил под красивый экран, а\u00a0не\u00a0под гистограмму.'}</p>
                    </div>
                </div>
            </Section>

            <Sticky side="bottom">
                <div className="bg-surface-base-page px-4 pt-2 pb-8">
                    <TextArea
                        value={message}
                        onChange={setMessage}
                        onSubmit={() => setMessage('')}
                        placeholder="Сообщение"
                        ariaLabel="Сообщение"
                        submitAriaLabel="Отправить"
                    />
                </div>
            </Sticky>
        </>
    );
}

export { ChatSolutionReview };
