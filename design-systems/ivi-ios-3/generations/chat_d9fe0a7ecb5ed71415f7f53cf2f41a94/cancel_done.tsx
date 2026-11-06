import { Navbar } from '@ds/components/Navbar';
import { EmptyState } from '@ds/components/EmptyState';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

function CancelDoneScreen() {
    const handleClose = () => {
        // заглушка: закрыть сценарий
    };
    const handleReturn = () => {
        // заглушка: вернуть подписку
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="transparent"
                    showBackButton={false}
                    showExtraButton
                    extraButtonIcon="close"
                    onExtraClick={handleClose}
                />
            </Sticky>

            <EmptyState icon="favorite" caption="Будем ждать! Вернуться можно в один клик" />

            <Sticky side="bottom">
                <Section spacingTop={2} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Вернуть подписку"
                        onClick={handleReturn}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export default CancelDoneScreen;
export { CancelDoneScreen };
