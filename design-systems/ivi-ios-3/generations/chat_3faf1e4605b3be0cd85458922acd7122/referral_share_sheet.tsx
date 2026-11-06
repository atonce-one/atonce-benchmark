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
 * ## Page: Referral share sheet
 *
 * Referral flow screen 4 of 6: a sheet over the invite screen where the user picks
 * contacts to send the invite to. Close control, no tab bar, one primary button.
 */
const INVITE_LINK = 'https://ivi.ru/invite/MARIA14';

function ReferralShareSheet() {
  const [selected, setSelected] = useState<string[]>(['maria', 'olga']);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const isSel = (id: string) => selected.includes(id);
  const mark = (id: string) =>
    isSel(id) ? undefined : <SymbolIcon name="add" size={20} />;

  const copyLink = () => {
    if (!navigator.clipboard) {
      setCopyState('failed');
      return;
    }
    navigator.clipboard.writeText(INVITE_LINK).then(
      () => setCopyState('copied'),
      () => setCopyState('failed'),
    );
  };

  const openShare = (url: string) => {
    window.open(url, '_blank', 'noopener');
  };

  const copyTitle =
    copyState === 'copied' ? 'Скопировано' : copyState === 'failed' ? 'Не вышло' : 'Ссылка';

  const count = selected.length;

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showNavigation
          showBackButton={false}
          showTitle
          title="Отправить приглашение"
          showExtraButton
          extraButtonIcon="close"
          onExtraClick={() => window.history.back()}
        />
      </Sticky>

      <Section spacingTop={2} spacingBottom={6}>
        <div className="grid grid-cols-4 gap-2">
          <Tile type="compact" className="w-full min-w-0" contentType="avatar" title="Telegram" avatarLetter="T" avatarColor="#229ed9" ariaLabel="Отправить в Telegram" onClick={() => openShare(`https://t.me/share/url?url=${encodeURIComponent(INVITE_LINK)}`)} />
          <Tile type="compact" className="w-full min-w-0" contentType="avatar" title="WhatsApp" avatarLetter="W" avatarColor="#25d366" ariaLabel="Отправить в WhatsApp" onClick={() => openShare(`https://wa.me/?text=${encodeURIComponent(INVITE_LINK)}`)} />
          <Tile type="compact" className="w-full min-w-0" contentType="avatar" title="СМС" avatarLetter="С" avatarColor="#34c759" ariaLabel="Отправить по СМС" onClick={() => openShare(`sms:?body=${encodeURIComponent(INVITE_LINK)}`)} />
          <Tile type="compact" className="w-full min-w-0" contentType="avatar" title={copyTitle} avatarLetter="Л" avatarColor="#a869f0" ariaLabel="Скопировать ссылку-приглашение" onClick={copyLink} />
        </div>
      </Section>

      <CellGroup title="Контакты" appearance="plate" spacingBottom={6}>
        <Cell size="regular" style="primary" title="Мария Иванова"
          leftSideType="avatar" leftSide={<Avatar size="toric" letter="М" letterColor="#f30745" hasSelectOverlay={isSel('maria')} />}
          actionType="empty" trailingView={mark('maria')} onAction={() => toggle('maria')} hasDivider />
        <Cell size="regular" style="primary" title="Дмитрий К."
          leftSideType="avatar" leftSide={<Avatar size="toric" letter="Д" letterColor="#00a5ff" hasSelectOverlay={isSel('dmitry')} />}
          actionType="empty" trailingView={mark('dmitry')} onAction={() => toggle('dmitry')} hasDivider />
        <Cell size="regular" style="primary" title="Ольга С."
          leftSideType="avatar" leftSide={<Avatar size="toric" letter="О" letterColor="#a869f0" hasSelectOverlay={isSel('olga')} />}
          actionType="empty" trailingView={mark('olga')} onAction={() => toggle('olga')} hasDivider />
        <Cell size="regular" style="primary" title="Алексей Петров"
          leftSideType="avatar" leftSide={<Avatar size="toric" letter="А" hasSelectOverlay={isSel('alex')} />}
          actionType="empty" trailingView={mark('alex')} onAction={() => toggle('alex')} hasDivider />
        <Cell size="regular" style="primary" title="Иван М."
          leftSideType="avatar" leftSide={<Avatar size="toric" letter="И" letterColor="#25d366" hasSelectOverlay={isSel('ivan')} />}
          actionType="empty" trailingView={mark('ivan')} onAction={() => toggle('ivan')} />
      </CellGroup>

      <Sticky side="bottom">
        <Section spacingTop={3} spacingBottom={8}>
          <Button
            style="primary"
            size={56}
            fullWidth
            label={count === 0 ? 'Выберите контакты' : `Отправить (${count})`}
            disabled={count === 0}
          />
        </Section>
      </Sticky>
    </>
  );
}

export { ReferralShareSheet };
