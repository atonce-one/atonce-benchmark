import React, { useState } from 'react';
import { Sheet } from '@ds/components/Sheet';
import { Navbar } from '@ds/components/Navbar';
import { CandidateKidAgePicker } from './components/CandidateKidAgePicker';

/**
 * ## Page: Возраст ребёнка
 *
 * Шаг 2 из 3 онбординга детского профиля. Один выбор возраста и одна кнопка.
 */
export default function KidAgeScreen() {
    const [age, setAge] = useState<string | undefined>(undefined);

    const goTo = (pageId: string) => {
        if (typeof window !== 'undefined') {
            window.location.assign(`./${pageId}`);
        }
    };

    return (
        <>
            <Sheet
                top={<Navbar showStatusBar showBackButton backButtonText="Назад" onBackClick={() => goTo('kid_create')} />}
            >
                <CandidateKidAgePicker
                    title="Сколько лет Алисе"
                    options={[
                        { id: '0-3', label: 'До\u00a03\u00a0лет', rating: '0+' },
                        { id: '4-6', label: '4–6\u00a0лет', rating: '6+' },
                        { id: '7-11', label: '7–11\u00a0лет', rating: '6+' },
                        { id: '12-plus', label: '12\u00a0лет и\u00a0старше', rating: '12+' },
                    ]}
                    value={age}
                    onChange={(id) => setAge(id)}
                    buttonLabel="Продолжить"
                    onContinue={() => goTo('kid_avatar')}
                    spacingTop={6}
                    spacingBottom={6}
                />
            </Sheet>
        </>
    );
}

export { KidAgeScreen };
