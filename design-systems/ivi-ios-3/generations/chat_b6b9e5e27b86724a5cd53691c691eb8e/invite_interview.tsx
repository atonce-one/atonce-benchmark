import React, { useEffect, useRef, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Section } from '@ds/components/Section';
import { Sheet } from '@ds/components/Sheet';
import { Sticky } from '@ds/components/Sticky';
import { TextArea } from '@ds/components/TextArea';
import { CandidateActionToast } from './components/CandidateActionToast';

function readNoEmailFlag(): boolean {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('noEmail') === '1';
}

function InviteInterviewScreen() {
    const [noEmail, setNoEmail] = useState<boolean>(readNoEmailFlag);
    const [sending, setSending] = useState(false);
    const [sheetOpen, setSheetOpen] = useState(true);
    const [toastVisible, setToastVisible] = useState(false);
    const [comment, setComment] = useState('');
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (timer.current) clearTimeout(timer.current);
        };
    }, []);

    const handleSend = () => {
        if (noEmail || sending) return;
        setSending(true);
        timer.current = setTimeout(() => {
            setSending(false);
            setSheetOpen(false);
            setToastVisible(true);
        }, 1500);
    };

    const handleUndo = () => {
        setToastVisible(false);
        setSheetOpen(true);
    };

    const candidateCard = (
        <CellGroup title="Кандидат">
            <Cell
                title="Анна Ковалёва"
                subtitle="Lead Product Designer · 8 лет"
                meta="320 000 ₽"
                actionType="empty"
            />
        </CellGroup>
    );

    if (!sheetOpen) {
        return (
            <>
                <Section spacingTop={6} spacingBottom={8}>
                    {candidateCard}
                </Section>
                <Sticky side="bottom">
                    <Section spacingTop={2} spacingBottom={4}>
                        <CandidateActionToast
                            visible={toastVisible}
                            tone="success"
                            message="Анна приглашена"
                            actionLabel="Отменить"
                            onAction={handleUndo}
                            autoHideMs={5000}
                            onHide={() => setToastVisible(false)}
                        />
                    </Section>
                </Sticky>
            </>
        );
    }

    return (
        <>
            <Sheet top={candidateCard}>
                <Section gap="Small" spacingTop={2} spacingBottom={2}>
                    <BlockHeader
                        header="Пригласить Анну на интервью"
                        size="page"
                        composition="chep"
                        arrowMode="none"
                    />
                </Section>

                <CellGroup title="Параметры интервью" spacingBottom={4}>
                    <Cell title="Формат" meta="Видеозвонок" actionType="shevron" hasDivider />
                    <Cell title="Дата" meta="18 марта, 14:00" actionType="shevron" hasDivider />
                    <Cell title="Интервьюер" meta="Мария Петрова" actionType="shevron" />
                </CellGroup>

                {noEmail ? (
                    <CellGroup
                        title="Нет email кандидата"
                        titleTone="error"
                        titlePlacement="inside"
                        spacingBottom={4}
                    >
                        <Cell
                            title="Email"
                            meta="Не указан"
                            actionType="buttonRight"
                            buttonText="Добавить"
                            buttonStyle="secondaryOverlay"
                            onAction={() => setNoEmail(false)}
                        />
                    </CellGroup>
                ) : (
                    <CellGroup title="Контакты" spacingBottom={4}>
                        <Cell title="Email" meta="anna.kovaleva@mail.ru" actionType="empty" />
                    </CellGroup>
                )}

                <Section gap="Tight" spacingBottom={4}>
                    <TextArea
                        value={comment}
                        onChange={setComment}
                        placeholder="Комментарий для кандидата"
                        ariaLabel="Комментарий для кандидата"
                        disabled={sending}
                    />
                </Section>
            </Sheet>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={2} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label={sending ? 'Отправляем приглашение' : 'Отправить приглашение'}
                        iconMode={sending ? 'withLoader' : 'noIcon'}
                        disabled={noEmail || sending}
                        onClick={handleSend}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export default InviteInterviewScreen;
export { InviteInterviewScreen };
