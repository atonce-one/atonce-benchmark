import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import type { Range } from '@ds/components/types';
import { CandidateProfileHeader } from './components/CandidateProfileHeader';
import { CandidateFitSummary } from './components/CandidateFitSummary';

type FitLevel = 'high' | 'medium' | 'low';
type FitState = 'done' | 'pending' | 'failed';

type Job = { title: string; company: string; period: string };
type HistoryEvent = { title: string; date: string };

type Candidate = {
    name: string;
    role: string;
    meta: string[];
    salary: string;
    salaryWarning?: string;
    photoSrc: string;
    score?: Range<0, 100>;
    level: FitLevel;
    state: FitState;
    strengths: string[];
    risks: string[];
    screenedAt?: string;
    jobs: Job[];
    history: HistoryEvent[];
    processedNote?: string;
};

const TOTAL = 30;

const CANDIDATES: Candidate[] = [
    {
        name: 'Анна Ковалёва',
        role: 'Lead Product Designer, Авито',
        meta: ['Стаж 8 лет', 'Москва'],
        salary: 'Ожидания 320 000 ₽',
        photoSrc: '/api/v0/assets/by-global-id/gid_asset_1d53c07e006f47dab671048079c42d76/content',
        score: 87,
        level: 'high',
        state: 'done',
        strengths: ['8 лет в продуктовом дизайне, из них 3 года лидом', 'Запускала дизайн-систему с нуля', 'Опыт в маркетплейсах и B2C'],
        risks: ['Мало опыта с исследованиями на количественных данных'],
        screenedAt: '13 марта',
        jobs: [
            { title: 'Lead Product Designer', company: 'Авито', period: '2022 — сейчас' },
            { title: 'Senior Product Designer', company: 'Ozon', period: '2019 — 2022' },
            { title: 'Product Designer', company: 'Тинькофф', period: '2016 — 2019' },
        ],
        history: [
            { title: 'Отклик на вакансию', date: '12 марта' },
            { title: 'AI-скрининг завершён', date: '13 марта' },
            { title: 'Карточку открыла Мария Петрова', date: '14 марта' },
        ],
    },
    {
        name: 'Дмитрий Орлов',
        role: 'Senior Product Designer, Сбер',
        meta: ['Стаж 6 лет', 'Санкт-Петербург'],
        salary: 'Ожидания 290 000 ₽',
        photoSrc: '/api/v0/assets/by-global-id/gid_asset_c5e8179e13fc4d8c865776cc82384535/content',
        level: 'medium',
        state: 'pending',
        strengths: [],
        risks: [],
        jobs: [
            { title: 'Senior Product Designer', company: 'Сбер', period: '2021 — сейчас' },
            { title: 'Product Designer', company: 'Яндекс', period: '2018 — 2021' },
        ],
        history: [
            { title: 'Отклик на вакансию', date: '14 марта' },
            { title: 'AI-скрининг начат', date: '14 марта' },
        ],
    },
    {
        name: 'Ким Джи А',
        role: 'Principal Designer, VK',
        meta: ['Стаж 10 лет', 'Москва'],
        salary: 'Ожидания 380 000 ₽',
        salaryWarning: 'Выше вилки на 30 000 ₽',
        photoSrc: '/api/v0/assets/by-global-id/gid_asset_5602df89f4ac4ee88fb469ecbb174d1b/content',
        score: 74,
        level: 'medium',
        state: 'done',
        strengths: ['10 лет в продуктовом дизайне', 'Управляла командой из 6 дизайнеров'],
        risks: ['Ожидания выше вилки на 30 000 ₽', 'Последние 2 года без B2C-продуктов'],
        screenedAt: '12 марта',
        jobs: [
            { title: 'Principal Designer', company: 'VK', period: '2020 — сейчас' },
            { title: 'Lead Designer', company: 'Lamoda', period: '2016 — 2020' },
        ],
        history: [
            { title: 'Отклик на вакансию', date: '11 марта' },
            { title: 'AI-скрининг завершён', date: '12 марта' },
        ],
    },
    {
        name: 'Елена Соколова',
        role: 'Product Designer, Ozon',
        meta: ['Стаж 5 лет', 'Казань'],
        salary: 'Ожидания 260 000 ₽',
        photoSrc: '/api/v0/assets/by-global-id/gid_asset_cb8dca91253f4e74b5d6a6e43fe81452/content',
        score: 81,
        level: 'high',
        state: 'done',
        strengths: ['Сильное портфолио мобильных интерфейсов', 'Опыт A/B-тестов'],
        risks: ['Нет опыта руководства'],
        screenedAt: '11 марта',
        jobs: [
            { title: 'Product Designer', company: 'Ozon', period: '2021 — сейчас' },
            { title: 'UI Designer', company: 'Самокат', period: '2019 — 2021' },
        ],
        history: [
            { title: 'Отклик на вакансию', date: '10 марта' },
            { title: 'AI-скрининг завершён', date: '11 марта' },
            { title: 'Приглашена на интервью', date: '14 марта' },
        ],
        processedNote: 'Пригласил Иван Смирнов, 14 марта',
    },
];

function candidateAt(position: number): Candidate {
    return CANDIDATES[(position - 2 + CANDIDATES.length * TOTAL) % CANDIDATES.length];
}

function goTo(page: string, tab?: string) {
    if (typeof window === 'undefined') return;
    const query = tab ? `?tab=${encodeURIComponent(tab)}` : '';
    window.location.href = `./${page}${query}`;
}

function readTab(): string {
    if (typeof window === 'undefined') return 'new';
    return new URLSearchParams(window.location.search).get('tab') ?? 'new';
}

export default function CandidateDetailScreen() {
    const [position, setPosition] = useState<number>(2);
    const [returnTab] = useState<string>(readTab);
    const candidate = candidateAt(position);
    const [processedByOther, setProcessedByOther] = useState<boolean>(Boolean(candidate.processedNote));

    const move = (delta: number) => {
        const next = Math.min(TOTAL - 1, Math.max(0, position + delta));
        setPosition(next);
        setProcessedByOther(Boolean(candidateAt(next).processedNote));
        if (typeof window !== 'undefined') window.scrollTo(0, 0);
    };

    const positionLabel = `${position + 1} из ${TOTAL}`;

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showBackButton
                    backButtonText="Кандидаты"
                    showTitle
                    title={positionLabel}
                    onBackClick={() => goTo('candidates_inbox', returnTab)}
                />
            </Sticky>

            <CandidateProfileHeader
                name={candidate.name}
                role={candidate.role}
                meta={candidate.meta}
                salary={candidate.salary}
                salaryWarning={candidate.salaryWarning}
                photoSrc={candidate.photoSrc}
                positionLabel={`Senior Product Designer · ${positionLabel}`}
                processedNote={processedByOther ? candidate.processedNote : undefined}
                hasPrev={position > 0}
                hasNext={position < TOTAL - 1}
                onPrev={() => move(-1)}
                onNext={() => move(1)}
            />

            <CandidateFitSummary
                state={candidate.state}
                score={candidate.score}
                level={candidate.level}
                strengths={candidate.strengths}
                risks={candidate.risks}
                screenedAt={candidate.screenedAt}
            />

            <CellGroup title="Опыт" spacingBottom={6}>
                {candidate.jobs.map((job) => (
                    <Cell
                        key={`${job.company}-${job.period}`}
                        size="regular"
                        style="primary"
                        title={job.title}
                        subtitle={job.company}
                        meta={job.period}
                        actionType="empty"
                    />
                ))}
            </CellGroup>

            <CellGroup title="История" spacingBottom={8}>
                {candidate.history.map((event) => (
                    <Cell
                        key={`${event.title}-${event.date}`}
                        size="regular"
                        style="primary"
                        title={event.title}
                        meta={event.date}
                        actionType="empty"
                    />
                ))}
            </CellGroup>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={2} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Пригласить"
                        disabled={processedByOther}
                        onClick={() => goTo('invite_interview')}
                    />
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        label="Отложить"
                        disabled={processedByOther}
                        onClick={() => goTo('postpone_decision')}
                    />
                    <Button
                        style="player"
                        size={48}
                        fullWidth
                        label="Отклонить"
                        disabled={processedByOther}
                        onClick={() => goTo('reject_reason')}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { CandidateDetailScreen };
