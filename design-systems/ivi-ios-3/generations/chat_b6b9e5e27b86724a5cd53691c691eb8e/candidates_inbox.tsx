import React, { useMemo, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { Button } from '@ds/components/Button';
import { CandidateApplicantRow } from './components/CandidateApplicantRow';
import { CandidateActionToast } from './components/CandidateActionToast';

type Status = 'new' | 'postponed' | 'invited' | 'rejected';
type FitLevel = 'high' | 'medium' | 'low';

type Candidate = {
    id: string;
    name: string;
    role: string;
    experience: string;
    salary: string;
    photoSrc: string;
    fitScore?: number;
    fitLevel: FitLevel;
    fitReason?: string;
    screening: 'done' | 'pending';
    queuePosition: number;
};

const TOTAL_NEW = 30;
const NBSP = '\u00A0';

const CANDIDATES: Candidate[] = [
    {
        id: 'c1',
        name: 'Анна Берёзова',
        role: 'Lead Product Designer',
        experience: `8${NBSP}лет`,
        salary: `320${NBSP}000${NBSP}₽`,
        photoSrc: '/api/v0/assets/by-global-id/gid_asset_cb8dca91253f4e74b5d6a6e43fe81452/content',
        fitScore: 92,
        fitLevel: 'high',
        fitReason: `8${NBSP}лет в${NBSP}B2B, нет опыта в${NBSP}финтехе`,
        screening: 'done',
        queuePosition: 1,
    },
    {
        id: 'c2',
        name: 'Михаил Белов',
        role: 'Senior Product Designer',
        experience: `5${NBSP}лет`,
        salary: `280${NBSP}000${NBSP}₽`,
        photoSrc: '/api/v0/assets/by-global-id/gid_asset_75b403c244ff48d6ad957d0df1f66c45/content',
        fitScore: 71,
        fitLevel: 'medium',
        fitReason: 'Сильный UI, мало опыта в исследованиях',
        screening: 'done',
        queuePosition: 2,
    },
    {
        id: 'c3',
        name: 'Ким Мин Джун',
        role: 'Product Designer',
        experience: `4${NBSP}года`,
        salary: `250${NBSP}000${NBSP}₽`,
        photoSrc: '/api/v0/assets/by-global-id/gid_asset_69511a2120ba4ca4a4d5ee7bc38268bd/content',
        fitLevel: 'medium',
        screening: 'pending',
        queuePosition: 3,
    },
    {
        id: 'c4',
        name: 'Игорь Строгов',
        role: 'UI Designer',
        experience: `2${NBSP}года`,
        salary: `400${NBSP}000${NBSP}₽`,
        photoSrc: '/api/v0/assets/by-global-id/gid_asset_1294f28da62c4a82b3d0f652cf99744e/content',
        fitScore: 34,
        fitLevel: 'low',
        fitReason: 'Ожидания выше вилки на 30%',
        screening: 'done',
        queuePosition: 4,
    },
    {
        id: 'c5',
        name: 'Елена Ом',
        role: 'Senior UX Designer',
        experience: `7${NBSP}лет`,
        salary: `300${NBSP}000${NBSP}₽`,
        photoSrc: '/api/v0/assets/by-global-id/gid_asset_3fd68314e21247fab0d9080a5b91e852/content',
        fitScore: 86,
        fitLevel: 'high',
        fitReason: 'Запускала мобильный банк, сильные исследования',
        screening: 'done',
        queuePosition: 5,
    },
    {
        id: 'c6',
        name: 'Виктор Гиллин',
        role: 'Art Director',
        experience: `12${NBSP}лет`,
        salary: `450${NBSP}000${NBSP}₽`,
        photoSrc: '/api/v0/assets/by-global-id/gid_asset_3370c1033af244ac90a63dc1ae4f4813/content',
        fitScore: 58,
        fitLevel: 'medium',
        fitReason: 'Сильный визуал, мало продуктовых метрик',
        screening: 'done',
        queuePosition: 0,
    },
];

const INITIAL_STATUS: Record<string, Status> = {
    c1: 'new',
    c2: 'new',
    c3: 'new',
    c4: 'new',
    c5: 'new',
    c6: 'postponed',
};

const TAB_STATUSES: Status[] = ['new', 'postponed', 'invited', 'rejected'];

type LastAction = { ids: string[]; previous: Record<string, Status>; message: string };

/**
 * ## Page: Candidates inbox
 *
 * Очередь новых откликов на вакансию: вкладки статусов, строки с AI-оценкой соответствия,
 * переход в карточку кандидата, режим массового выбора и уведомление с отменой.
 */
function CandidatesInboxScreen() {
    const [activeTab, setActiveTab] = useState(0);
    const [statuses, setStatuses] = useState<Record<string, Status>>(INITIAL_STATUS);
    const [selecting, setSelecting] = useState(false);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [lastAction, setLastAction] = useState<LastAction | null>(null);

    const processedFromNew = useMemo(
        () => CANDIDATES.filter((c) => INITIAL_STATUS[c.id] === 'new' && statuses[c.id] !== 'new').length,
        [statuses],
    );
    const newCount = TOTAL_NEW - processedFromNew;
    const countOf = (status: Status) => CANDIDATES.filter((c) => statuses[c.id] === status).length;

    const activeStatus = TAB_STATUSES[activeTab];
    const visible = CANDIDATES.filter((c) => statuses[c.id] === activeStatus);

    const openCandidate = (candidate: Candidate) => {
        const position = candidate.queuePosition || 1;
        window.location.href = `candidate_detail?id=${candidate.id}&position=${position}&total=${TOTAL_NEW}&tab=${activeStatus}`;
    };

    const toggleSelecting = () => {
        setSelecting((prev) => !prev);
        setSelectedIds([]);
    };

    const toggleSelected = (id: string, value: boolean) => {
        setSelectedIds((prev) => (value ? [...prev, id] : prev.filter((x) => x !== id)));
    };

    const decide = (next: Status) => {
        if (selectedIds.length === 0) return;
        const previous: Record<string, Status> = {};
        selectedIds.forEach((id) => {
            previous[id] = statuses[id];
        });
        setStatuses((prev) => {
            const updated = { ...prev };
            selectedIds.forEach((id) => {
                updated[id] = next;
            });
            return updated;
        });
        const first = CANDIDATES.find((c) => c.id === selectedIds[0]);
        const single = selectedIds.length === 1 && first ? first.name : null;
        const verb = next === 'invited' ? 'приглашены на интервью' : next === 'rejected' ? 'отклонены' : 'отложены';
        const verbSingle = next === 'invited' ? 'приглашён на интервью' : next === 'rejected' ? 'отклонён' : 'отложен';
        const message = single ? `${single}: ${verbSingle}` : `Кандидаты (${selectedIds.length}) ${verb}`;
        setLastAction({ ids: selectedIds, previous, message });
        setSelectedIds([]);
        setSelecting(false);
    };

    const goToBulkReject = () => {
        if (selectedIds.length === 0) return;
        window.location.href = `reject_reason?mode=bulk&ids=${selectedIds.join(',')}`;
    };

    const undo = () => {
        if (!lastAction) return;
        const restore = lastAction.previous;
        setStatuses((prev) => ({ ...prev, ...restore }));
        setLastAction(null);
    };

    const postponedCount = countOf('postponed');
    const invitedCount = countOf('invited');
    const rejectedCount = countOf('rejected');

    const tabs = [
        { id: 'new', title: 'Новые', subscription: String(newCount) },
        { id: 'postponed', title: 'Отложенные', subscription: postponedCount ? String(postponedCount) : undefined },
        { id: 'invited', title: 'Приглашённые', subscription: invitedCount ? String(invitedCount) : undefined },
        { id: 'rejected', title: 'Отклонённые', subscription: rejectedCount ? String(rejectedCount) : undefined },
    ];

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showBackButton
                    showTitle
                    title="Senior Product Designer"
                    showExtraButton
                    extraButtonText={selecting ? 'Готово' : 'Выбрать'}
                    onExtraClick={toggleSelecting}
                />
            </Sticky>

            <Section gap="Small" spacingTop={2} spacingBottom={2}>
                <ScrollableTabs
                    tabs={tabs}
                    activeIndex={activeTab}
                    onTabClick={(index) => {
                        setActiveTab(index);
                        setSelectedIds([]);
                    }}
                    showArrows={false}
                    ariaLabel="Статусы кандидатов"
                />
            </Section>

            <Section gap="Tight" spacingBottom={8}>
                {visible.map((c) => (
                    <CandidateApplicantRow
                        key={c.id}
                        name={c.name}
                        role={c.role}
                        experience={c.experience}
                        salary={c.salary}
                        photoSrc={c.photoSrc}
                        fitScore={c.fitScore}
                        fitLevel={c.fitLevel}
                        fitReason={c.fitReason}
                        screeningState={c.screening}
                        status={activeStatus === 'new' ? undefined : statuses[c.id]}
                        selectable={selecting}
                        selected={selectedIds.includes(c.id)}
                        onSelectedChange={(value) => toggleSelected(c.id, value)}
                        onClick={() => openCandidate(c)}
                    />
                ))}
            </Section>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={2} spacingBottom={4}>
                    <CandidateActionToast
                        visible={lastAction !== null}
                        tone="success"
                        message={lastAction ? lastAction.message : ''}
                        actionLabel="Отменить"
                        onAction={undo}
                        autoHideMs={5000}
                        onHide={() => setLastAction(null)}
                    />
                    {selecting ? (
                        <Button
                            style="primary"
                            size={48}
                            fullWidth
                            label={selectedIds.length ? `Пригласить (${selectedIds.length})` : 'Пригласить'}
                            disabled={selectedIds.length === 0}
                            onClick={() => decide('invited')}
                        />
                    ) : null}
                    {selecting ? (
                        <Button
                            style="secondaryOverlay"
                            size={48}
                            fullWidth
                            label={selectedIds.length ? `Отложить (${selectedIds.length})` : 'Отложить'}
                            disabled={selectedIds.length === 0}
                            onClick={() => decide('postponed')}
                        />
                    ) : null}
                    {selecting ? (
                        <Button
                            style="player"
                            size={48}
                            fullWidth
                            label={selectedIds.length ? `Отклонить (${selectedIds.length})` : 'Отклонить'}
                            disabled={selectedIds.length === 0}
                            onClick={goToBulkReject}
                        />
                    ) : null}
                </Section>
            </Sticky>
        </>
    );
}

export default CandidatesInboxScreen;
export { CandidatesInboxScreen };
