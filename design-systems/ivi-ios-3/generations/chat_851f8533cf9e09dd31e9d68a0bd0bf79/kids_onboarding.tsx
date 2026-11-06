import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { EmptyState } from '@ds/components/EmptyState';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * Онбординг детского профиля, шаг 1: пустая вкладка «Детям».
 * Одна иконка, одна фраза, одна кнопка, которая ведёт на kid_create.
 */
function KidsOnboardingScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showTitle title="Детям" showBackButton={false} />
            </Sticky>
            <EmptyState icon="user_kid" caption="Здесь будут мультфильмы и сказки, подобранные по возрасту" />
            <Section spacingTop={2} spacingBottom={6}>
                <Button
                    style="primary"
                    size={48}
                    fullWidth
                    label="Создать детский профиль"
                    onClick={() => window.location.assign('./kid_create')}
                />
            </Section>
            <Sticky side="bottom">
                <TabBarApp activeIndex={3} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}

export { KidsOnboardingScreen };
