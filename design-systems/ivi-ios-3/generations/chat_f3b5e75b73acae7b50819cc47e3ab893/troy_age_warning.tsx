import { AgeBadge } from '@ds/components/AgeBadge';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { SymbolIcon } from '@ds/components/SymbolIcon';

type TroyAgeWarningProps = {
    onCloseClick?: () => void;
    onConfirmAgeClick?: () => void;
    onLeaveClick?: () => void;
};

/**
 * ## Page: Troy Age Warning
 *
 * «Троя: Война крови», 2026, 18+. One warning icon, the 18+ pictogram, one title,
 * one line about the content, and two buttons pinned to the bottom.
 * No real age check: the buttons and the close button hand off to host callbacks.
 */
function TroyAgeWarningScreen({
    onCloseClick,
    onConfirmAgeClick,
    onLeaveClick,
}: TroyAgeWarningProps) {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    size="large"
                    style="trugu"
                    surface="transparent"
                    showBackButton={false}
                    showCloseButton
                    closeButtonPosition="right"
                    onCloseClick={onCloseClick}
                />
            </Sticky>

            <Section backgroundColor="#1a0506" gap="Tight" spacingTop={12} spacingBottom={12}>
                <SymbolIcon name="warning_filled" size={56} color="#e5262f" />
                <AgeBadge age="18+" />
                <BlockHeader header="Детям смотреть нельзя" size="page" arrowMode="none" />
                <BlockHeader
                    header="Строго 18+"
                    subheader="В фильме жестокие сцены насилия и откровенные сцены анального секса"
                    size="section"
                    composition="chep"
                    arrowMode="none"
                />
            </Section>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={4} spacingBottom={4}>
                    <Button style="primary" size={48} fullWidth label="Мне есть 18" onClick={onConfirmAgeClick} />
                    <Button style="player" size={48} fullWidth label="Уйти" onClick={onLeaveClick} />
                </Section>
            </Sticky>
        </>
    );
}

export { TroyAgeWarningScreen };
