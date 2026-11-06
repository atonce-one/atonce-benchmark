import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { Widget } from '@ds/components/Widget';

/**
 * ## Page: Cancel · Pause
 *
 * Step 4 of 7 in the ivi cancellation retention flow. Offers a 1–3 month pause
 * instead of cancelling, for users who have no time to watch.
 */
function CancelPauseScreen() {
    const handleBack = () => {
        // Back to the previous step (cancel_reason) — handled by the host.
    };

    const handlePause = (payload: { userId?: string | number; action: string; ts: number }) => {
        // Stub: the host app starts the 2-month subscription pause here.
        void payload;
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton surface="opaque" onBackClick={handleBack} />
            </Sticky>

            <Section spacingTop={2} spacingBottom={4}>
                <BlockHeader header="Нет времени смотреть?" size="page" arrowMode="none" />
            </Section>

            <Widget
                title="Поставьте подписку на паузу"
                subtitle="Списаний не будет. История и рекомендации сохранятся"
                buttonLabel="Пауза на 2 месяца"
                buttonVariant="Secondary"
                onAction={handlePause}
            >
                Можно выбрать 1, 2 или 3 месяца
            </Widget>

            <Sticky side="bottom">
                <Section spacingTop={4} spacingBottom={4}>
                    <Button
                        style="player"
                        size={48}
                        fullWidth
                        label="Всё равно отменить"
                        href="./cancel_confirm"
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { CancelPauseScreen };
