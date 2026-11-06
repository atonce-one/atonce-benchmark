import React, { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { CheckOption } from '@ds/components/CheckOption';
import { Section } from '@ds/components/Section';
import { Sheet } from '@ds/components/Sheet';
import { Sticky } from '@ds/components/Sticky';
import { TextArea } from '@ds/components/TextArea';
import { CandidateActionToast } from './components/CandidateActionToast';
import { CandidateApplicantRow } from './components/CandidateApplicantRow';

const REASONS: string[] = [
    'Мало релевантного опыта',
    'Зарплатные ожидания выше вилки',
    'Не подходит локация или формат',
    'Не прошёл AI-скрининг',
    'Другое',
];

const OTHER = 'Другое';

type Applicant = {
    id: string;
    name: string;
    nameAcc: string;
    role: string;
    experience: string;
    salary: string;
    photoSrc: string;
    fitScore: number;
    fitLevel: 'high' | 'medium' | 'low';
    fitReason: string;
};

const APPLICANTS: Applicant[] = [
    {
        id: 'anna',
        name: 'Анна Берёзова',
        nameAcc: 'Анну',
        role: 'Lead Product Designer',
        experience: '8 лет',
        salary: '320 000 ₽',
        photoSrc: '/api/v0/assets/by-global-id/gid_asset_8efcd739546d462f82ea61354b1a8fa7/content',
        fitScore: 92,
        fitLevel: 'high',
        fitReason: 'Вела редизайн B2B-продукта с нуля',
    },
    {
        id: 'mikhail',
        name: 'Михаил Белов',
        nameAcc: 'Михаила',
        role: 'Senior Product Designer',
        experience: '5 лет',
        salary: '280 000 ₽',
        photoSrc: '/api/v0/assets/by-global-id/gid_asset_1755e2fc547249b2b4bf8e24377250f3/content',
        fitScore: 68,
        fitLevel: 'medium',
        fitReason: 'Сильный UI, мало опыта в исследованиях',
    },
    {
        id: 'igor',
        name: 'Игорь Строгов',
        nameAcc: 'Игоря',
        role: 'UI Designer',
        experience: '2 года',
        salary: '400 000 ₽',
        photoSrc: '/api/v0/assets/by-global-id/gid_asset_1294f28da62c4a82b3d0f652cf99744e/content',
        fitScore: 31,
        fitLevel: 'low',
        fitReason: 'Ожидания выше вилки на 30%',
    },
    {
        id: 'rachel',
        name: 'Рэйчел Кондо',
        nameAcc: 'Рэйчел',
        role: 'Product Designer',
        experience: '4 года',
        salary: '250 000 ₽',
        photoSrc: '/api/v0/assets/by-global-id/gid_asset_24a9cce2cb1044b89fa941a38a4966c4/content',
        fitScore: 54,
        fitLevel: 'medium',
        fitReason: 'Опыт в e-commerce, нет B2B',
    },
];

function RejectReasonScreen() {
    const [targetIds, setTargetIds] = useState<string[]>(['anna']);
    const [sheetOpen, setSheetOpen] = useState(true);
    const [reasons, setReasons] = useState<string[]>([]);
    const [comment, setComment] = useState('');
    const [sendEmail, setSendEmail] = useState(true);
    const [rejectedIds, setRejectedIds] = useState<string[]>([]);
    const [lastRejected, setLastRejected] = useState<string[]>([]);
    const [toastVisible, setToastVisible] = useState(false);

    const pending = APPLICANTS.filter((a) => !rejectedIds.includes(a.id));
    const targets = APPLICANTS.filter((a) => targetIds.includes(a.id));
    const isBulk = targets.length > 1;
    const otherSelected = reasons.includes(OTHER);
    const canReject = reasons.length > 0 && (!otherSelected || comment.trim().length > 0);

    const title = isBulk
        ? `Почему отклоняем ${targets.length} кандидатов?`
        : `Почему отклоняем ${targets[0]?.nameAcc ?? 'кандидата'}?`;

    const openSheet = (ids: string[]) => {
        setTargetIds(ids);
        setReasons([]);
        setComment('');
        setSendEmail(true);
        setToastVisible(false);
        setSheetOpen(true);
    };

    const toggleReason = (label: string, checked: boolean) => {
        setReasons((prev) => (checked ? [...prev, label] : prev.filter((r) => r !== label)));
        if (label === OTHER && !checked) setComment('');
    };

    const confirmReject = () => {
        if (!canReject) return;
        setRejectedIds((prev) => [...prev, ...targetIds]);
        setLastRejected(targetIds);
        setSheetOpen(false);
        setToastVisible(true);
    };

    const undoReject = () => {
        setRejectedIds((prev) => prev.filter((id) => !lastRejected.includes(id)));
        setLastRejected([]);
        setToastVisible(false);
    };

    if (sheetOpen) {
        return (
            <>
                <Sheet>
                    <Section gap="Small" spacingTop={2} spacingBottom={4}>
                        <BlockHeader
                            header={title}
                            subheader="Причина видна только команде найма"
                            size="page"
                            composition="chep"
                            arrowMode="none"
                        />
                    </Section>

                    <Section gap="Tight" spacingBottom={4}>
                        {REASONS.map((label) => (
                            <CheckOption
                                key={label}
                                label={label}
                                checked={reasons.includes(label)}
                                onChange={(checked) => toggleReason(label, checked)}
                            />
                        ))}
                        {otherSelected && (
                            <TextArea
                                value={comment}
                                onChange={setComment}
                                placeholder="Опишите причину"
                                ariaLabel="Комментарий к причине"
                            />
                        )}
                    </Section>

                    <CellGroup spacingBottom={8}>
                        <Cell
                            title={isBulk ? 'Отправить письмо кандидатам' : 'Отправить письмо кандидату'}
                            size="regular"
                            style="primary"
                            actionType="switcher"
                            checked={sendEmail}
                            onCheckedChange={setSendEmail}
                        />
                    </CellGroup>
                </Sheet>

                <Sticky side="bottom">
                    <Section gap="Tight" spacingTop={2} spacingBottom={4}>
                        <Button
                            style="primary"
                            size={48}
                            fullWidth
                            label={isBulk ? `Отклонить ${targets.length} кандидатов` : 'Отклонить'}
                            disabled={!canReject}
                            onClick={confirmReject}
                        />
                        <Button style="player" size={48} fullWidth label="Отмена" onClick={() => setSheetOpen(false)} />
                    </Section>
                </Sticky>
            </>
        );
    }

    return (
        <>
            <Section gap="Small" spacingTop={6} spacingBottom={4}>
                <BlockHeader header="Отклики" subheader="Product Designer" size="page" composition="chep" arrowMode="none" />
            </Section>

            <Section gap="Tight" spacingBottom={8}>
                {pending.map((a) => (
                    <CandidateApplicantRow
                        key={a.id}
                        name={a.name}
                        role={a.role}
                        experience={a.experience}
                        salary={a.salary}
                        photoSrc={a.photoSrc}
                        fitScore={a.fitScore}
                        fitLevel={a.fitLevel}
                        fitReason={a.fitReason}
                        onClick={() => openSheet([a.id])}
                    />
                ))}
            </Section>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={2} spacingBottom={4}>
                    <CandidateActionToast
                        visible={toastVisible}
                        tone="success"
                        message={lastRejected.length > 1 ? 'Кандидаты отклонены' : 'Кандидат отклонён'}
                        actionLabel="Отменить"
                        onAction={undoReject}
                        autoHideMs={5000}
                        onHide={() => setToastVisible(false)}
                    />
                    {pending.length > 1 && (
                        <Button
                            style="secondaryOverlay"
                            size={48}
                            fullWidth
                            label={`Отклонить ${pending.length} кандидатов`}
                            onClick={() => openSheet(pending.map((a) => a.id))}
                        />
                    )}
                </Section>
            </Sticky>
        </>
    );
}

export default RejectReasonScreen;
export { RejectReasonScreen };
