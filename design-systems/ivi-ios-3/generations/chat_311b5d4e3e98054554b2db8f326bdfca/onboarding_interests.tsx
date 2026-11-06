import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SlidePoints } from '@ds/components/SlidePoints';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';

type OnboardingInterestsProps = {
    onBackClick?: () => void;
    onExtraClick?: () => void;
    onClick?: () => void;
};

export default function OnboardingInterests({ onBackClick, onExtraClick, onClick }: OnboardingInterestsProps = {}) {
    const [formats, setFormats] = useState<boolean[]>([true, false, false, false]);
    const [genres, setGenres] = useState<boolean[]>([true, false, false, false, false, false, false]);

    const toggleFormat = (index: number) =>
        setFormats((prev) => prev.map((v, i) => (i === index ? !v : v)));
    const toggleGenre = (index: number) =>
        setGenres((prev) => prev.map((v, i) => (i === index ? !v : v)));

    const hasSelection = formats.some(Boolean) || genres.some(Boolean);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="transparent"
                    size="large"
                    style="trugu"
                    titleSize="pageLarge"
                    showTitle
                    title="Что вам нравится"
                    showBackButton
                    onBackClick={onBackClick}
                    showExtraButton
                    extraButtonText="Пропустить"
                    onExtraClick={onExtraClick}
                />
            </Sticky>

            <Section gap="None" spacingTop={2} spacingBottom={6}>
                <SlidePoints count={3} activeIndex={1} label="Шаг 2 из 3" />
            </Section>

            <Section gap="None" spacingBottom={2}>
                <BlockHeader header="Форматы" size="section" arrowMode="none" />
            </Section>
            <CategoryTabs
                spacingBottom={6}
                onItemClick={toggleFormat}
                items={[
                    { label: 'Фильмы', status: formats[0] ? 'selected' : 'idle', showIcon: false },
                    { label: 'Сериалы', status: formats[1] ? 'selected' : 'idle', showIcon: false },
                    { label: 'Мультфильмы', status: formats[2] ? 'selected' : 'idle', showIcon: false },
                    { label: 'Мини-драмы', status: formats[3] ? 'selected' : 'idle', showIcon: false },
                ]}
            />

            <Section gap="None" spacingBottom={2}>
                <BlockHeader header="Жанры" size="section" arrowMode="none" />
            </Section>
            <CategoryTabs
                spacingBottom={8}
                onItemClick={toggleGenre}
                items={[
                    { label: 'Комедии', status: genres[0] ? 'selected' : 'idle', showIcon: false },
                    { label: 'Драмы', status: genres[1] ? 'selected' : 'idle', showIcon: false },
                    { label: 'Триллеры', status: genres[2] ? 'selected' : 'idle', showIcon: false },
                    { label: 'Фантастика', status: genres[3] ? 'selected' : 'idle', showIcon: false },
                    { label: 'Мелодрамы', status: genres[4] ? 'selected' : 'idle', showIcon: false },
                    { label: 'Детективы', status: genres[5] ? 'selected' : 'idle', showIcon: false },
                    { label: 'Ужасы', status: genres[6] ? 'selected' : 'idle', showIcon: false },
                ]}
            />

            <Sticky side="bottom" zIndex={30}>
                <Section gap="Tight" spacingTop={2} spacingBottom={4} background="Primary">
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Продолжить"
                        disabled={!hasSelection}
                        onClick={hasSelection ? onClick : undefined}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { OnboardingInterests };
