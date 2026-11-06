import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { AvatarGroup } from '@ds/components/AvatarGroup';
import { TextBadge } from '@ds/components/TextBadge';
import { Button } from '@ds/components/Button';
import { SharingIcon } from '@ds/components/SharingIcon';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

type Member = { id: string; name: string; letter: string; color: string };
type InviteStatus = 'pending' | 'resent' | 'expired';
type Invite = { id: string; contact: string; status: InviteStatus; date: string };
type Target = { kind: 'member'; id: string } | { kind: 'invite'; id: string } | null;

const SEATS_TOTAL = 5;
const OWNER_AVATAR = '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content';

const INVITE_SUBTITLE: Record<InviteStatus, string> = {
  pending: 'ждёт ответа',
  resent: 'отправлено повторно',
  expired: 'срок ссылки истёк',
};

/**
 * ## Page: Subscription members
 * Управление участниками подписки «Иви для всей семьи».
 * Наверху наглядная шкала мест из аватарок, ниже один список участников с разными аватарками
 * и компактный блок приглашений. Действия открываются в листе снизу, удаление и отмена требуют подтверждения.
 */
function SubscriptionMembersScreen() {
  const [activeTab, setActiveTab] = useState(4);
  const [ownProfileAdded, setOwnProfileAdded] = useState(false);
  const [members, setMembers] = useState<Member[]>([
    { id: 'acceptor', name: 'Акцептор', letter: 'А', color: '#7B61FF' },
  ]);
  const [invites, setInvites] = useState<Invite[]>([
    { id: 'mail', contact: 'invitation@ivi.ru', status: 'pending', date: '12 мая' },
    { id: 'phone', contact: '+7 999 777-09-09', status: 'expired', date: '28 апреля' },
  ]);
  const [target, setTarget] = useState<Target>(null);
  const [confirming, setConfirming] = useState(false);

  const used = 1 + members.length + invites.length + (ownProfileAdded ? 1 : 0);
  const free = SEATS_TOTAL - used;

  const groupItems = [
    { id: 'owner', imageSrc: OWNER_AVATAR, title: 'Донор' },
    ...members.map((m) => ({ id: m.id, letter: m.letter, title: m.name })),
    ...(ownProfileAdded ? [{ id: 'adult', letter: 'В', title: 'Взрослый' }] : []),
    ...invites.map((i) => ({ id: i.id, letter: '?', title: i.contact })),
  ];

  const close = () => { setTarget(null); setConfirming(false); };
  const member = target?.kind === 'member' ? members.find((m) => m.id === target.id) : undefined;
  const invite = target?.kind === 'invite' ? invites.find((i) => i.id === target.id) : undefined;

  const removeMember = (id: string) => { setMembers((list) => list.filter((m) => m.id !== id)); close(); };
  const cancelInvite = (id: string) => { setInvites((list) => list.filter((i) => i.id !== id)); close(); };
  const resendInvite = (id: string) => {
    setInvites((list) => list.map((i) => (i.id === id ? { ...i, status: 'resent', date: 'сегодня' } : i)));
    close();
  };

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()} />
    </Sticky>

    <Navbar size="large" style="trugu" titleSize="pageLarge" title="Участники подписки"
      showTitle showBackButton={false} spacingTop={0} spacingBottom={2} />

    <Section gap="Medium" spacingBottom={8}>
      <AvatarGroup items={groupItems} emptySlots={Math.max(0, free)} maxVisible={SEATS_TOTAL}
        size={32} surface="page" ariaLabel={`Занято ${used} из ${SEATS_TOTAL} мест`} />
      <BlockHeader header={`Занято ${used} из ${SEATS_TOTAL} мест`} size="section" composition="chep"
        subheader={free > 0 ? `Можно пригласить ещё ${free}` : 'Все места заняты'} />
    </Section>

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Участники" size="section" />
      <Section sidePadding="None" spacingBottom={0} gap="Joined">
        <Cell size="regular" style="primary" title="Донор" subtitle="Это вы"
          leftSideType="avatar" leftSide={<Avatar size="kira" imageSrc={OWNER_AVATAR} alt="Донор" />}
          actionType="empty" trailingView={<TextBadge label="Владелец" size="small" variant="beirut" />} />
        {members.map((m) => (
          <Cell key={m.id} size="regular" style="primary" title={m.name}
            leftSideType="avatar" leftSide={<Avatar size="kira" letter={m.letter} letterColor={m.color} />}
            actionType="shevron" onAction={() => setTarget({ kind: 'member', id: m.id })} />
        ))}
        {ownProfileAdded ? (
          <Cell size="regular" style="primary" title="Взрослый" subtitle="Ваш профиль"
            leftSideType="avatar" leftSide={<Avatar size="kira" letter="В" letterColor="#2EC4B6" />}
            actionType="empty" />
        ) : (
          <Cell size="regular" style="primary" title="Взрослый" subtitle="Ваш профиль без подписки"
            leftSideType="avatar" leftSide={<Avatar size="kira" letter="В" letterColor="#2EC4B6" />}
            actionType="buttonRight" buttonText="Добавить" buttonStyle="lightOverlay"
            onAction={() => setOwnProfileAdded(true)} />
        )}
      </Section>
    </Section>

    {invites.length > 0 && (
      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="Приглашения" size="section" />
        <Section sidePadding="None" spacingBottom={0} gap="Joined">
          {invites.map((i) => (
            <Cell key={i.id} size="regular" style="primary" title={i.contact}
              subtitle={INVITE_SUBTITLE[i.status]}
              leftSideType="avatar" leftSide={<SharingIcon name="invitation" size={40} />}
              actionType="shevron" onAction={() => setTarget({ kind: 'invite', id: i.id })}
              trailingView={i.status === 'expired'
                ? <TextBadge label="Истекло" size="small" variant="hanoi" />
                : undefined} />
          ))}
        </Section>
      </Section>
    )}

    <Section gap="Tight" spacingBottom={6}>
      <Button size={48} style="primary" fullWidth label="Пригласить участника"
        disabled={free <= 0} />
    </Section>

    <Sticky side="bottom" zIndex={30}>
      {member ? (
        <Section background="Secondary" className="rounded-t-lg" spacingTop={6} spacingBottom={8} gap="Medium">
          {confirming ? (
            <BlockHeader header={`Удалить ${member.name} из подписки?`} size="section" composition="chep"
              subheader="Аккаунт останется, но смотреть по подписке будет нельзя. Место освободится сразу" />
          ) : (
            <BlockHeader header={member.name} size="section" composition="chep"
              subheader="Участник подписки" />
          )}
          <Section sidePadding="None" spacingBottom={0} gap="Tight">
            {confirming ? (
              <Button size={48} style="primary" fullWidth label="Удалить" onClick={() => removeMember(member.id)} />
            ) : (
              <Button size={48} style="secondaryOverlay" fullWidth label="Удалить из подписки" onClick={() => setConfirming(true)} />
            )}
            <Button size={48} style="tertiary" fullWidth label="Отмена" onClick={close} />
          </Section>
        </Section>
      ) : invite ? (
        <Section background="Secondary" className="rounded-t-lg" spacingTop={6} spacingBottom={8} gap="Medium">
          {confirming ? (
            <BlockHeader header="Отменить приглашение?" size="section" composition="chep"
              subheader={`Ссылка для ${invite.contact} перестанет работать, место освободится`} />
          ) : (
            <BlockHeader header={invite.contact} size="section" composition="chep"
              subheader={`Приглашение от ${invite.date} · ${INVITE_SUBTITLE[invite.status]}`} />
          )}
          <Section sidePadding="None" spacingBottom={0} gap="Tight">
            {confirming ? (
              <Button size={48} style="primary" fullWidth label="Отменить приглашение" onClick={() => cancelInvite(invite.id)} />
            ) : (
              <>
                <Button size={48} style="primary" fullWidth
                  label={invite.status === 'expired' ? 'Отправить новую ссылку' : 'Отправить повторно'}
                  onClick={() => resendInvite(invite.id)} />
                <Button size={48} style="secondaryOverlay" fullWidth label="Отменить приглашение" onClick={() => setConfirming(true)} />
              </>
            )}
            <Button size={48} style="tertiary" fullWidth label={confirming ? 'Не отменять' : 'Закрыть'} onClick={close} />
          </Section>
        </Section>
      ) : (
        <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
      )}
    </Sticky>
  </>;
}

export { SubscriptionMembersScreen };
