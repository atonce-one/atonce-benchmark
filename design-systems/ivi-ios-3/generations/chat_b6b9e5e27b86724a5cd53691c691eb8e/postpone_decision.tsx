import React, { useState } from 'react';
import { Sheet } from '@ds/components/Sheet';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CheckOption } from '@ds/components/CheckOption';
import { TextArea } from '@ds/components/TextArea';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';
import { CandidateActionToast } from './components/CandidateActionToast';

const terms = [
    'Завтра утром',
    'Через 3 дня',
    'Через неделю',
    'После интервью с другими кандидатами',
];

const reminders = [
    'Напомним завтра в 10:00',
    'Напомним через 3 дня в 10:00',
    'Напомним через неделю в 10:00',
    'Напомним после интервью с другими кандидатами',
];

function PostponeDecisionScreen() {
    const [selected, setSelected] = useState<number | null>(null);
    const [note, setNote] = useState('');
    const [postponed, setPostponed] = useState(false);
    const [toastVisible, setToastVisible] = useState(false);

    const confirm = () => {
        if (selected === null) return;
        setPostponed(true);
        setToastVisible(true);
    };

    const undo = () => {
        setPostponed(false);
        setToastVisible(false);
    };

    if (postponed) {
        return (
            <>
                <Section gap="Small" spacingTop={6} spacingBottom={4}>
                    <BlockHeader
                        header="Отложенные"
                        subheader={`Анна Смирнова · ${selected !== null ? terms[selected].toLowerCase() : ''}${note ? ` · ${note}` : ''}`}
                        size="page"
                        composition="chep"
                        arrowMode="none"
                    />
                </Section>
                <Sticky side="bottom">
                    <Section spacingTop={2} spacingBottom={4}>
                        <CandidateActionToast
                            visible={toastVisible}
                            tone="success"
                            message={selected !== null ? reminders[selected] : 'Напомним завтра в 10:00'}
                            actionLabel="Отменить"
                            onAction={undo}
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
            <Sheet>
                <Section gap="Small" spacingTop={2} spacingBottom={4}>
                    <BlockHeader
                        header="Когда вернуться к Анне?"
                        subheader="Кандидат перейдёт во вкладку «Отложенные»"
                        size="section"
                        composition="chep"
                        arrowMode="none"
                    />
                </Section>
                <Section gap="Tight" spacingBottom={4}>
                    {terms.map((label, index) => (
                        <CheckOption
                            key={label}
                            label={label}
                            checked={selected === index}
                            onChange={(checked) => setSelected(checked ? index : null)}
                        />
                    ))}
                </Section>
                <Section spacingBottom={4}>
                    <TextArea
                        value={note}
                        onChange={setNote}
                        placeholder="Заметка для себя"
                        ariaLabel="Заметка для себя"
                    />
                </Section>
                <Section spacingBottom={6}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Отложить"
                        disabled={selected === null}
                        onClick={confirm}
                    />
                </Section>
            </Sheet>
        </>
    );
}

export default PostponeDecisionScreen;
export { PostponeDecisionScreen };
