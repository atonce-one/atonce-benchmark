A screen of the product, composed from this system's components: `survey.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { useState } from 'react';
import { BlockHeader } from './components/BlockHeader';
import { Button } from './components/Button';
import { CheckOption } from './components/CheckOption';
import { Navbar } from './components/Navbar';
import { Section } from './components/Section';
import { Sticky } from './components/Sticky';

const reasons = [
    'Остались платные фильмы и сериалы',
    'Видео не запускается',
    'Плохое качество видео и звука',
    'Тормозит видео',
    'Слишком дорого',
    'Не пользуюсь',
    'Мало новинок',
    'Нет интересного для меня',
];

/**
 * ## Page: Survey
 *
 * Why the person is leaving. The reasons scroll. Stay and leave stay pinned to the bottom.
 * 
 */
export function SurveyScreen() {
    const [selected, setSelected] = useState<number | null>(null);
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="transparent" showExtraButton extraButtonIcon="close" />
            </Sticky>

            <Section gap="Small" spacingTop={2} spacingBottom={4}>
                <BlockHeader
                    header="Почему хочешь выйти из подписки?"
                    subheader="Твоё мнение сделает Иви лучше"
                    size="page"
                    composition="chep"
                    arrowMode="none"
                />
            </Section>

            <Section gap="Tight" spacingBottom={8}>
                {reasons.map((label, index) => (
                    <CheckOption
                        key={label}
                        label={label}
                        checked={selected === index}
                        onChange={(checked) => setSelected(checked ? index : null)}
                    />
                ))}
            </Section>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={2} spacingBottom={4}>
                    <Button style="primary" size={48} fullWidth label="Остаться в подписке" />
                    <Button style="player" size={48} fullWidth label="Выйти из подписки" />
                </Section>
            </Sticky>
        </>
    );
}
```
