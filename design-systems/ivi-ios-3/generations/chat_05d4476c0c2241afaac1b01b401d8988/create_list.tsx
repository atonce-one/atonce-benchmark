import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Input } from '@ds/components/Input';
import { TextArea } from '@ds/components/TextArea';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';

/**
 * ## Page: Create list
 * Создание нового ранжированного списка фильмов.
 */
function CreateListScreen() {
  const [title, setTitle] = useState('Лучшее 2026');
  const [description, setDescription] = useState('');
  const [query, setQuery] = useState('');
  const [ranked, setRanked] = useState(true);
  const [isPublic, setIsPublic] = useState(true);

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton={false} showCloseButton closeButtonPosition="right"
        showTitle title="Новый список" onCloseClick={() => window.history.back()} />
    </Sticky>

    <Section gap="Small" spacingTop={4} spacingBottom={6}>
      <Input floatingLabel placeholder="Название" value={title} onChange={setTitle} ariaLabel="Название" />
      <TextArea placeholder="Описание" value={description} onChange={setDescription}
        ariaLabel="Описание" />
    </Section>

    <CellGroup title="Настройки" spacingBottom={6}>
      <Cell size="medium" style="primary" title="Ранжированный список"
        subtitle="Фильмы будут пронумерованы по порядку" actionType="switcher"
        checked={ranked} onCheckedChange={setRanked} hasDivider />
      <Cell size="medium" style="primary" title="Публичный"
        subtitle="Список увидят все пользователи" actionType="switcher"
        checked={isPublic} onCheckedChange={setIsPublic} />
    </CellGroup>

    <Section gap="Small" spacingBottom={4}>
      <Input rounding="pill" placeholder="Добавить фильм" value={query} onChange={setQuery}
        ariaLabel="Добавить фильм" hasLeftSide leftSideType="icon"
        leftSide={<DefaultIcon name="search" size={20} />} />
    </Section>

    <CellGroup title="Выбрано 5 фильмов" spacingBottom={6}>
      <Cell size="regular" style="primary" title="1. Привет, снова" subtitle="2025" actionType="empty"
        leftSideType="avatar" hasDivider
        leftSide={<img className="size-full object-cover rounded-sm" alt="Постер фильма «Привет, снова»"
          src="/api/v0/assets/by-global-id/gid_asset_8084e423b51f4e62aa11a31292b93c44/content" />} />
      <Cell size="regular" style="primary" title="2. 13 клиническая" subtitle="2022" actionType="empty"
        leftSideType="avatar" hasDivider
        leftSide={<img className="size-full object-cover rounded-sm" alt="Постер фильма «13 клиническая»"
          src="/api/v0/assets/by-global-id/gid_asset_4b2a22bc6a3347f7b10350e1977f0e23/content" />} />
      <Cell size="regular" style="primary" title="3. Склифосовский" subtitle="2012" actionType="empty"
        leftSideType="avatar" hasDivider
        leftSide={<img className="size-full object-cover rounded-sm" alt="Постер «Склифосовский»"
          src="/api/v0/base/ivi-ios/asset-content/ivi/ios/files/posters/sklif.jpg" />} />
      <Cell size="regular" style="primary" title="4. Ирония судьбы, или С лёгким паром!" subtitle="1975" actionType="empty"
        leftSideType="avatar" hasDivider
        leftSide={<img className="size-full object-cover rounded-sm" alt="Постер фильма «Ирония судьбы»"
          src="/api/v0/base/ivi-ios/asset-content/ivi/ios/files/posters/ironiya-sudby.jpg" />} />
      <Cell size="regular" style="primary" title="5. Основатель" subtitle="2016" actionType="empty"
        leftSideType="avatar"
        leftSide={<img className="size-full object-cover rounded-sm" alt="Постер фильма «Основатель»"
          src="/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content" />} />
    </CellGroup>

    <Sticky side="bottom">
      <Section spacingTop={3} spacingBottom={6}>
        <Button label="Создать список" style="primary" size={56} fullWidth />
      </Section>
    </Sticky>
  </>;
}

export { CreateListScreen };
