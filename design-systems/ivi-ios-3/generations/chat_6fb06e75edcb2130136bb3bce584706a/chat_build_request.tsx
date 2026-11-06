import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';

/**
 * ## Page: Chat build request
 * Короткая переписка: сообщение пользователя и два статусных сообщения ассистента Atonce.
 * Аватары — буквенные: подходящих фото и логотипа в Asset Manager нет.
 */
function ChatBuildRequestScreen() {
  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          showTitle
          title="Luminous Backdrop"
          onBackClick={() => window.history.back()}
        />
      </Sticky>

      <Section gap="Small" spacingTop={4} spacingBottom={6}>
        <Cell
          size="regular"
          style="transparent"
          title="Andrey Tarasov"
          meta="10:22 PM"
          subtitle="давай соберем такой экран"
          subtitleLines="none"
          leftSideType="avatar"
          leftSide={<Avatar letter="A" alt="Andrey Tarasov" />}
          actionType="empty"
        />
        <Cell
          size="regular"
          style="transparent"
          title="Atonce"
          subtitle="Начинаю создание экрана на основе референса PayPal."
          subtitleLines="none"
          leftSideType="avatar"
          leftSide={<Avatar letter="A" alt="Atonce" />}
          actionType="empty"
        />
        <Cell
          size="regular"
          style="transparent"
          title="Atonce"
          subtitle="Читаю правила и компоненты дизайн-системы Finom Mobile."
          subtitleLines="none"
          leftSideType="avatar"
          leftSide={<Avatar letter="A" alt="Atonce" />}
          actionType="empty"
        />
      </Section>
    </>
  );
}

export { ChatBuildRequestScreen };
