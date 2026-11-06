import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { EmptyState } from '@ds/components/EmptyState';
import { Button } from '@ds/components/Button';
import { CandidateApplicantRow } from './components/CandidateApplicantRow';

const POSTPONED = [
    {
        id: 'viktor-gillin',
        name: 'Виктор Гиллин',
        role: 'Art Director',
        experience: '12\u00A0лет',
        salary: '450\u00A0000\u00A0₽',
        fitScore: 58,
        fitReason: 'Сильный визуал, мало продуктовых метрик',
    },
    {
        id: 'olga-remezova',
        name: 'Ольга Ремезова',
        role: 'Senior Product Designer',
        experience: '6\u00A0лет',
        salary: '330\u00A0000\u00A0₽',
        fitScore: 74,
        fitReason: 'Сильные исследования, ожидания у верхней границы вилки',
    },
    {
        id: 'denis-karpov',
        name: 'Денис Карпов',
        role: 'Product Designer',
        experience: '4\u00A0года',
        salary: '240\u00A0000\u00A0₽',
        fitScore: 63,
        fitReason: 'Хороший UI, нет опыта в B2B',
    },
];

/**
 * ## Page: Review done
 *
 * Вкладка «Новые» после разбора всех 30 кандидатов. Одна иконка, одно предложение, одна кнопка внизу экрана.
 */
export default function ReviewDoneScreen() {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="transparent" showBackButton />
            </Sticky>
            <Navbar
                size="large"
                style="trugu"
                titleSize="pageLarge"
                showTitle
                title="Senior Product Designer"
                showBackButton={false}
                spacingBottom={2}
            />
            <Section spacingTop={2} spacingBottom={2}>
                <ScrollableTabs
                    showArrows={false}
                    ariaLabel="Статусы кандидатов"
                    activeIndex={activeTab}
                    onTabClick={setActiveTab}
                    tabs={[
                        { id: 'new', title: 'Новые', subscription: '0' },
                        { id: 'postponed', title: 'Отложенные', subscription: '5' },
                        { id: 'invited', title: 'Приглашённые', subscription: '6' },
                        { id: 'rejected', title: 'Отклонённые', subscription: '19' },
                    ]}
                />
            </Section>
            {activeTab === 0 && (
                <EmptyState
                    icon="list"
                    caption="Все новые кандидаты разобраны. Отложенных — 5, к ним можно вернуться сейчас"
                />
            )}
            {activeTab === 1 && (
                <Section gap="Tight" spacingBottom={8}>
                    {POSTPONED.map((c) => (
                        <CandidateApplicantRow
                            key={c.id}
                            status="postponed"
                            name={c.name}
                            role={c.role}
                            experience={c.experience}
                            salary={c.salary}
                            fitScore={c.fitScore}
                            fitLevel="medium"
                            fitReason={c.fitReason}
                            screeningState="done"
                            onClick={() => {
                                window.location.href = `candidate_detail?id=${c.id}&tab=postponed`;
                            }}
                        />
                    ))}
                </Section>
            )}
            {activeTab === 2 && (
                <EmptyState icon="user_add" caption="Приглашённые — 6 кандидатов, список открывается в очереди откликов" />
            )}
            {activeTab === 3 && (
                <EmptyState icon="hide" caption="Отклонённые — 19 кандидатов, список открывается в очереди откликов" />
            )}
            {activeTab === 0 && (
                <Sticky side="bottom">
                    <Section gap="Tight" spacingTop={2} spacingBottom={4}>
                        <Button
                            style="primary"
                            size={48}
                            fullWidth
                            label="Открыть отложенных"
                            onClick={() => setActiveTab(1)}
                        />
                    </Section>
                </Sticky>
            )}
        </>
    );
}

export { ReviewDoneScreen };
