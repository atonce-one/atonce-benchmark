A screen of the product, composed from this system's components: `settings.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { TabBarApp } from './components/TabBarApp';
import { Section } from './components/Section';
import { BlockHeader } from './components/BlockHeader';
import { Cell } from './components/Cell';
import { AppIconPicker } from './components/AppIconPicker';
import { AvatarPillar } from './components/AvatarPillar';
import { StorageUsageBar } from './components/StorageUsageBar';
import { Sticky } from './components/Sticky';

/**
 * ## Page: Settings
 * App settings from Figma acROPKos5TA9fsRepCSPqw / 1:22527.
 * The page only composes DS components. Local switches and icon selection
 * are preview state; native settings/security/navigation require host callbacks.
 * App icon images use stable Asset Manager URLs from ivi/ios/files/images/avatarpillar.
 */
function SettingsScreen() {
  const [activeTab, setActiveTab] = useState(0);
  const [appIcon, setAppIcon] = useState('primary');
  const [keepScreenOn, setKeepScreenOn] = useState(false);
  const [wifiOnly, setWifiOnly] = useState(false);
  const [horizontalOnly, setHorizontalOnly] = useState(false);
  const [stereoOnly, setStereoOnly] = useState(false);
  const [showAccountPicker, setShowAccountPicker] = useState(false);
  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()} />
    </Sticky>

    <Section spacingTop={0} spacingBottom={6} gap="None">
      <BlockHeader header="Настройки" size="pageLarge" />
    </Section>

    <AppIconPicker header="Иконка приложения" count={8}
      value={appIcon} onChange={setAppIcon} spacingTop={2} spacingBottom={6}>
      <AvatarPillar value="primary" title="Основная"
        imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png" />
      <AvatarPillar value="dark" title="Потемнее"
        imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png" />
      <AvatarPillar value="officer" title="Разрешите обратиться"
        imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-green.png" />
      <AvatarPillar value="lada" title="Лада Голд"
        imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-gold.png" />
      <AvatarPillar value="mono" title="Монохром"
        imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-old.png" />
    </AppIconPicker>

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Родительский контроль" size="section" composition="chep"
        subheader="Пин-код защищает от переключения во взрослые аккаунты и от случайных покупок" />
      <Section sidePadding="None" spacingBottom={0} gap="Joined">
        <Cell size="regular" style="primary" title="Пин-код" subtitle="Изменить" actionType="empty" />
        <Cell size="regular" style="primary" title="Аккаунты с пин-кодами" subtitle="Настройки" actionType="empty" />
      </Section>
    </Section>

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Загрузки" size="section" />
      <StorageUsageBar occupied={229} ivi={38} free={93} />
      <Section sidePadding="None" spacingBottom={0} gap="Joined">
        <Cell size="regular" style="primary" title="Качество загружаемого контента" subtitle="Среднее" actionType="shevron" />
        <Cell size="regular" style="primary" title="Не выключать экран" subtitle="При загрузке видео"
          actionType="switcher" checked={keepScreenOn} onCheckedChange={setKeepScreenOn} />
        <Cell size="regular" style="primary" title="Удалить всё" meta="2,01 ГБ" actionType="empty" />
        <Cell size="medium" style="primary" title="Только по Wi-Fi" actionType="switcher"
          checked={wifiOnly} onCheckedChange={setWifiOnly} />
      </Section>
    </Section>

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Просмотр видео" size="section" />
      <Section sidePadding="None" spacingBottom={0} gap="Joined">
        <Cell size="medium" style="primary" title="Только горизонтальная"
          subtitle="Ориентация плеера" subtitlePosition="above" actionType="switcher"
          checked={horizontalOnly} onCheckedChange={setHorizontalOnly} />
        <Cell size="medium" style="primary" title="Только звук 2.0" actionType="switcher"
          checked={stereoOnly} onCheckedChange={setStereoOnly} />
      </Section>
    </Section>

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Уведомления" size="section" />
      <Cell size="medium" style="primary" title="Настройка уведомлений" actionType="shevron" />
    </Section>

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Выбор аккаунта" size="section" />
      <Cell size="medium" style="primary" title="Показывать на этом устройстве" actionType="switcher"
        checked={showAccountPicker} onCheckedChange={setShowAccountPicker} />
    </Section>

    <Sticky side="bottom">
      <TabBarApp
        activeIndex={activeTab}
        onItemClick={setActiveTab}
        showGradient
      />
    </Sticky>
  </>;
}

export { SettingsScreen };
```
