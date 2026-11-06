import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Tile } from '@ds/components/Tile';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Share invite sheet
 * Referral flow step 4: pick contacts and a messenger, then send the invites.
 */
function ReferralShareSheet() {
    const [selected, setSelected] = useState<Record<string, boolean>>({
        maria: true,
        ivan: true,
        olga: false,
        dmitry: false,
    });
    const [channel, setChannel] = useState('messages');
    const toggle = (key: string) => setSelected((prev) => ({ ...prev, [key]: !prev[key] }));
    const count = Object.values(selected).filter(Boolean).length;
    const indicator = (on: boolean) => (
        <span className="flex size-6 shrink-0 items-center justify-center overflow-hidden [&_svg]:!size-6 [&>*]:!size-6">
            {on ? (
                <SymbolIcon name="success_fill" size={20} />
            ) : (
                <span className="block size-5 rounded-full border-2 border-white/40" />
            )}
        </span>
    );
    const close = () => {
        window.location.href = './referral_invite';
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton={false}
                    showCloseButton
                    closeButtonPosition="right"
                    showExtraButton
                    extraButtonIcon="close"
                    onExtraClick={close}
                    showTitle
                    title="Share invite"
                    onCloseClick={close}
                />
            </Sticky>

            <Section spacingTop={4} spacingBottom={6} gap="Small">
                <div className="grid w-full grid-cols-2 gap-2 justify-items-stretch">
                    <Tile type="compact" contentType="avatar" avatarLetter="M" title="Messages"
                        ariaLabel="Send via Messages" enabled={channel === 'messages'}
                        onClick={() => setChannel('messages')} />
                    <Tile type="compact" contentType="avatar" avatarLetter="T" title="Telegram"
                        ariaLabel="Send via Telegram" enabled={channel === 'telegram'}
                        onClick={() => setChannel('telegram')} />
                    <Tile type="compact" contentType="avatar" avatarLetter="W" title="WhatsApp"
                        ariaLabel="Send via WhatsApp" enabled={channel === 'whatsapp'}
                        onClick={() => setChannel('whatsapp')} />
                    <Tile type="compact" contentType="avatar" avatarLetter="L" title="Copy link"
                        ariaLabel="Copy invite link" enabled={channel === 'link'}
                        onClick={() => setChannel('link')} />
                </div>
            </Section>

            <CellGroup title="Contacts" spacingBottom={6}>
                <Cell size="medium" style="primary" title="Maria K." leftSideType="avatar" actionType="empty"
                    leftSide={<Avatar letter="M" alt="Maria K." />}
                    trailingView={indicator(selected.maria)} onAction={() => toggle('maria')} hasDivider />
                <Cell size="medium" style="primary" title="Ivan P." leftSideType="avatar" actionType="empty"
                    leftSide={<Avatar letter="I" alt="Ivan P." />}
                    trailingView={indicator(selected.ivan)} onAction={() => toggle('ivan')} hasDivider />
                <Cell size="medium" style="primary" title="Olga S." leftSideType="avatar" actionType="empty"
                    leftSide={<Avatar letter="O" alt="Olga S." />}
                    trailingView={indicator(selected.olga)} onAction={() => toggle('olga')} hasDivider />
                <Cell size="medium" style="primary" title="Dmitry L." leftSideType="avatar" actionType="empty"
                    leftSide={<Avatar letter="D" alt="Dmitry L." />}
                    trailingView={indicator(selected.dmitry)} onAction={() => toggle('dmitry')} />
            </CellGroup>

            <Sticky side="bottom">
                <Section spacingTop={4} spacingBottom={8}>
                    <Button
                        style="primary"
                        size={56}
                        fullWidth
                        label={count === 1 ? 'Send 1 invite' : `Send ${count} invites`}
                        href="./referral_tracker"
                        disabled={count === 0}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { ReferralShareSheet };
export default ReferralShareSheet;
