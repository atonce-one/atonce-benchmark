A screen of the product, composed from this system's components: `notification_settings.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { useState } from 'react';
import { BlockHeader } from './components/BlockHeader';
import { Cell } from './components/Cell';
import { CellGroup } from './components/CellGroup';
import { Navbar } from './components/Navbar';
import { Section } from './components/Section';
import { Sticky } from './components/Sticky';
import { TabBarApp } from './components/TabBarApp';

/**
 * ## Page: Notification settings
 *
 * Three switch groups. The artboard is named «уведомления»; the screen is the preference list.
 * 
 */
function NotificationSettingsScreen() {
    const [giftsEmail, setGiftsEmail] = useState(true);
    const [giftsSms, setGiftsSms] = useState(false);
    const [giftsPush, setGiftsPush] = useState(false);
    const [iviEmail, setIviEmail] = useState(true);
    const [iviPush, setIviPush] = useState(true);
    const [iviSms, setIviSms] = useState(false);
    const [newEmail, setNewEmail] = useState(false);
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="transparent" showBackButton />
            </Sticky>
            <Section spacingTop={0} spacingBottom={4} gap="None">
                <BlockHeader header="Настройки" size="pageLarge" />
            </Section>

            <Section gap="Small" spacingBottom={2}>
                <BlockHeader
                    header="Подарки и специальные предложения"
                    subheader="Бесплатные фильмы подписчикам, подарки, акции и прочие приятные бонусы"
                    size="section"
                    composition="chep"
                    arrowMode="none"
                />
            </Section>
            <CellGroup spacingBottom={6}>
                <Cell title="E-mail" actionType="switcher" checked={giftsEmail} onCheckedChange={setGiftsEmail} hasDivider />
                <Cell title="SMS" actionType="switcher" checked={giftsSms} onCheckedChange={setGiftsSms} hasDivider />
                <Cell title="Push" actionType="switcher" checked={giftsPush} onCheckedChange={setGiftsPush} />
            </CellGroup>

            <Section gap="Small" spacingBottom={2}>
                <BlockHeader
                    header="Вы на Иви"
                    subheader="Порекомендуем лучшее, напомним о недосмотренных и сообщим о выходе любимых фильмов и сериалов"
                    size="section"
                    composition="chep"
                    arrowMode="none"
                />
            </Section>
            <CellGroup spacingBottom={6}>
                <Cell title="E-mail" actionType="switcher" checked={iviEmail} onCheckedChange={setIviEmail} hasDivider />
                <Cell title="Push" actionType="switcher" checked={iviPush} onCheckedChange={setIviPush} hasDivider />
                <Cell title="SMS" actionType="switcher" checked={iviSms} onCheckedChange={setIviSms} />
            </CellGroup>

            <Section gap="Small" spacingBottom={2}>
                <BlockHeader header="Новинки" size="section" arrowMode="none" />
            </Section>
            <CellGroup spacingBottom={8}>
                <Cell title="E-mail" actionType="switcher" checked={newEmail} onCheckedChange={setNewEmail} />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={4} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}

export { NotificationSettingsScreen };
```
