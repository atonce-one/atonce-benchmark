import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateApplicantRow } from './components/CandidateApplicantRow';
import { CandidateActionToast } from './components/CandidateActionToast';

type Status = 'new' | 'postponed' | 'invited' | 'rejected';
type Tone = 'success' | 'warning' | 'error';

type Toast = {
    message: string;
    tone: Tone;
    actionLabel: string;
    kind: 'undo' | 'confirmInvite';
};

type Snapshot = {
    statuses: Record<string, Status>;
    selected: string[];
};

const HIGH_FIT_IDS = ['karina', 'viktor', 'lilia'];
const PENDING_IDS = ['aron'];
const TAKEN_BY_OTHER = ['viktor'];
const NAMES: Record<string, string> = {
    karina: 'Карина Ланская',
    viktor: 'Виктор Гилев',
    lilia: 'Лилия Вахова',
    aron: 'Арон Мотин',
    elena: 'Елена Фомина',
};

function candidatesWord(n: number): string {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return 'кандидат';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'кандидата';
    return 'кандидатов';
}

export default function BulkSelectionScreen() {
    const [selectionMode, setSelectionMode] = useState(true);
    const [selected, setSelected] = useState<string[]>(['karina', 'viktor', 'lilia', 'aron']);
    const [statuses, setStatuses] = useState<Record<string, Status>>({
        karina: 'new',
        viktor: 'new',
        lilia: 'new',
        aron: 'new',
        elena: 'new',
    });
    const [toast, setToast] = useState<Toast | null>(null);
    const [snapshot, setSnapshot] = useState<Snapshot | null>(null);

    const count = selected.length;
    const isSelected = (id: string) => selected.includes(id);

    const toggle = (id: string, value: boolean) => {
        setSelected((prev) => (value ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((x) => x !== id)));
    };

    const selectHighFit = () => {
        setSelected((prev) => {
            const next = [...prev];
            HIGH_FIT_IDS.forEach((id) => {
                if (!next.includes(id)) next.push(id);
            });
            return next;
        });
    };

    const applyDecision = (decision: Status) => {
        const prevSnapshot: Snapshot = { statuses: { ...statuses }, selected: [...selected] };
        const failed = decision === 'invited' ? selected.filter((id) => TAKEN_BY_OTHER.includes(id)) : [];
        const done = selected.filter((id) => !failed.includes(id));
        const nextStatuses = { ...statuses };
        done.forEach((id) => {
            nextStatuses[id] = decision;
        });
        setStatuses(nextStatuses);
        setSelected(failed);
        setSnapshot(prevSnapshot);

        if (failed.length > 0) {
            setToast({
                message: `${done.length} из ${selected.length} обработаны, ${failed.length} уже приглашён другим рекрутером`,
                tone: 'warning',
                actionLabel: 'Отменить',
                kind: 'undo',
            });
            return;
        }
        const verb = decision === 'invited' ? 'приглашены на интервью' : 'отложены';
        setToast({
            message: `${done.length} ${candidatesWord(done.length)} ${verb}`,
            tone: 'success',
            actionLabel: 'Отменить',
            kind: 'undo',
        });
    };

    const onInvite = () => {
        const pending = selected.filter((id) => PENDING_IDS.includes(id));
        if (pending.length > 0 && toast?.kind !== 'confirmInvite') {
            setToast({
                message: `У ${pending.map((id) => NAMES[id]).join(', ')} скрининг ещё идёт. Пригласить без результата?`,
                tone: 'warning',
                actionLabel: 'Пригласить',
                kind: 'confirmInvite',
            });
            return;
        }
        applyDecision('invited');
    };

    const onToastAction = () => {
        if (!toast) return;
        if (toast.kind === 'confirmInvite') {
            applyDecision('invited');
            return;
        }
        if (snapshot) {
            setStatuses(snapshot.statuses);
            setSelected(snapshot.selected);
            setSnapshot(null);
        }
        setToast({ message: 'Решение отменено', tone: 'success', actionLabel: '', kind: 'undo' });
    };

    const shownStatus = (id: string): Status | undefined => (statuses[id] === 'new' ? undefined : statuses[id]);
    const noSelection = count === 0;

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showBackButton={false}
                    showTitle
                    title={selectionMode ? `Выбрано ${count}` : 'Отклики'}
                    showExtraButton
                    extraButtonText={selectionMode ? 'Готово' : 'Выбрать'}
                    onExtraClick={() => {
                        setSelectionMode((v) => !v);
                        setToast(null);
                    }}
                />
            </Sticky>

            {selectionMode ? (
                <Section spacingTop={2} spacingBottom={2}>
                    <Button
                        style="secondaryOverlay"
                        size={40}
                        label="Выбрать все с соответствием выше 80%"
                        onClick={selectHighFit}
                    />
                </Section>
            ) : null}

            <Section gap="Tight" spacingTop={2} spacingBottom={8}>
                <CandidateApplicantRow
                    name="Карина Ланская"
                    role="Lead Product Designer"
                    experience="9 лет"
                    salary="340 000 ₽"
                    photoSrc="/api/v0/assets/by-global-id/gid_asset_6863d20826294fe09a74604db33047c2/content"
                    fitScore={91}
                    fitLevel="high"
                    fitReason="Строила дизайн-систему в финтехе"
                    status={shownStatus('karina')}
                    selectable={selectionMode}
                    selected={isSelected('karina')}
                    onSelectedChange={(v) => toggle('karina', v)}
                />
                <CandidateApplicantRow
                    name="Виктор Гилев"
                    role="Senior Product Designer"
                    experience="6 лет"
                    salary="300 000 ₽"
                    photoSrc="/api/v0/assets/by-global-id/gid_asset_3370c1033af244ac90a63dc1ae4f4813/content"
                    fitScore={86}
                    fitLevel="high"
                    fitReason="Сильные исследования и прототипы"
                    status={shownStatus('viktor')}
                    selectable={selectionMode}
                    selected={isSelected('viktor')}
                    onSelectedChange={(v) => toggle('viktor', v)}
                />
                <CandidateApplicantRow
                    name="Лилия Вахова"
                    role="Product Designer"
                    experience="5 лет"
                    salary="270 000 ₽"
                    photoSrc="/api/v0/assets/by-global-id/gid_asset_dc0e5946be704da89bc4f032e7d25a99/content"
                    fitScore={84}
                    fitLevel="high"
                    fitReason="Опыт в B2B SaaS и аналитике"
                    status={shownStatus('lilia')}
                    selectable={selectionMode}
                    selected={isSelected('lilia')}
                    onSelectedChange={(v) => toggle('lilia', v)}
                />
                <CandidateApplicantRow
                    name="Арон Мотин"
                    role="Senior UX Designer"
                    experience="7 лет"
                    salary="310 000 ₽"
                    photoSrc="/api/v0/assets/by-global-id/gid_asset_d7bc9a661c02418099b558c55b5ef89a/content"
                    fitLevel="medium"
                    screeningState="pending"
                    status={shownStatus('aron')}
                    selectable={selectionMode}
                    selected={isSelected('aron')}
                    onSelectedChange={(v) => toggle('aron', v)}
                />
                <CandidateApplicantRow
                    name="Елена Фомина"
                    role="UI Designer"
                    experience="3 года"
                    salary="220 000 ₽"
                    photoSrc="/api/v0/assets/by-global-id/gid_asset_257256739230433c8986136cc7ef864d/content"
                    fitScore={64}
                    fitLevel="medium"
                    fitReason="Хороший визуал, мало продуктового опыта"
                    status={shownStatus('elena')}
                    selectable={selectionMode}
                    selected={isSelected('elena')}
                    onSelectedChange={(v) => toggle('elena', v)}
                />
            </Section>

            {selectionMode ? (
                <Sticky side="bottom">
                    <Section gap="Tight" spacingTop={2} spacingBottom={4}>
                        {toast ? (
                            <CandidateActionToast
                                visible
                                tone={toast.tone}
                                message={toast.message}
                                actionLabel={toast.actionLabel}
                                onAction={onToastAction}
                                autoHideMs={toast.kind === 'undo' ? 6000 : undefined}
                                onHide={() => setToast(null)}
                            />
                        ) : null}
                        <Button
                            style="primary"
                            size={48}
                            fullWidth
                            label={noSelection ? 'Пригласить' : `Пригласить ${count}`}
                            disabled={noSelection}
                            onClick={onInvite}
                        />
                        <Button
                            style="secondaryOverlay"
                            size={48}
                            fullWidth
                            label={noSelection ? 'Отложить' : `Отложить ${count}`}
                            disabled={noSelection}
                            onClick={() => applyDecision('postponed')}
                        />
                        <Button
                            style="player"
                            size={48}
                            fullWidth
                            label={noSelection ? 'Отклонить' : `Отклонить ${count}`}
                            disabled={noSelection}
                            href={noSelection ? undefined : `reject_reason?mode=bulk&ids=${selected.join(',')}`}
                        />
                    </Section>
                </Sticky>
            ) : null}
        </>
    );
}

export { BulkSelectionScreen };
