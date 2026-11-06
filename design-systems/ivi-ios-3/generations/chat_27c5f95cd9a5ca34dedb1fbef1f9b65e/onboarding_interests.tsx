import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateOnboardingStep } from './components/CandidateOnboardingStep';

function OnboardingInterestsScreen() {
  const [selected, setSelected] = useState<boolean[]>([false, false, false, false, false, false, false, false, false, false]);
  const toggle = (index: number) => setSelected((prev) => prev.map((value, i) => (i === index ? !value : value)));
  const hasSelection = selected.some(Boolean);

  return <>
    <Sticky side="top" zIndex={20} stackChildren={false}>
      <Navbar
        showStatusBar
        surface="opaque"
        showBackButton
        backButtonText="Назад"
        onBackClick={() => { window.location.href = './onboarding_welcome'; }}
        showExtraButton
        extraButtonText="Пропустить"
        onExtraClick={() => { window.dispatchEvent(new CustomEvent('ivi:onboarding-finish', { detail: { from: 'onboarding_interests' } })); }}
      />
    </Sticky>
    <CandidateOnboardingStep
      title="Что вам нравится?"
      description="Выберите жанры — мы подберём рекомендации под ваш вкус."
      options={[
        { label: 'Комедии', selected: selected[0] },
        { label: 'Драмы', selected: selected[1] },
        { label: 'Боевики', selected: selected[2] },
        { label: 'Фантастика', selected: selected[3] },
        { label: 'Детективы', selected: selected[4] },
        { label: 'Мелодрамы', selected: selected[5] },
        { label: 'Ужасы', selected: selected[6] },
        { label: 'Приключения', selected: selected[7] },
        { label: 'Мультфильмы', selected: selected[8] },
        { label: 'Документальное', selected: selected[9] },
      ]}
      onOptionToggle={toggle}
      stepsCount={3}
      activeStep={1}
      ctaLabel="Далее"
      ctaDisabled={!hasSelection}
      ctaHref={hasSelection ? './onboarding_ready' : undefined}
    />
    <Sticky side="bottom"><TabBarApp variant="indicatorOnly" /></Sticky>
  </>;
}

export default OnboardingInterestsScreen;
export { OnboardingInterestsScreen };
