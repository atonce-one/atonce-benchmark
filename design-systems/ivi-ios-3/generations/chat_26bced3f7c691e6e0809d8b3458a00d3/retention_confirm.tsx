import { Navbar } from '@ds/components/Navbar';
import { ContinueWatching } from '@ds/components/ContinueWatching';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateRetentionPrompt } from './components/CandidateRetentionPrompt';

type RetentionConfirmProps = {
  onItemClick?: (index: number) => void;
  onAction?: () => void;
  onKeepSubscription?: () => void;
  onCancelSubscription?: () => void;
};

/**
 * ## Page: Retention confirm
 *
 * Шаг 4 из 4 флоу удержания: напоминание о недосмотренном, пауза вместо отмены и финальное подтверждение.
 * Страница ничего не списывает и не отменяет — всё делают колбэки хоста.
 */
function RetentionConfirmScreen({
  onItemClick,
  onAction,
  onKeepSubscription,
  onCancelSubscription,
}: RetentionConfirmProps = {}) {
  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar
          showStatusBar
          surface="opaque"
          showBackButton
          showTitle
          title="Отмена подписки"
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <CandidateRetentionPrompt
        title="Вы не досмотрели"
        subtitle="После отмены эти серии станут недоступны, а вы остановились на самом интересном."
        primaryActionText=""
        secondaryActionText=""
        spacingTop={4}
        spacingBottom={0}
      />
      <ContinueWatching
        header="Продолжить просмотр"
        spacingTop={6}
        spacingBottom={0}
        onItemClick={(index) => onItemClick?.(index)}
        items={[
          {
            posterUrl: '/api/v0/assets/by-global-id/gid_asset_d7d18013653943bb84e457ad9b3b31be/content',
            title: '13 клиническая',
            subtitle: 'Сезон 1, серия 1',
            remainingTime: 'осталось 24 мин',
            progress: 45,
          },
          {
            posterUrl: '/api/v0/assets/by-global-id/gid_asset_c171c9fcd9544e48bcc94364de398350/content',
            title: 'Наследники',
            subtitle: 'Сезон 1, серия 8',
            remainingTime: 'осталось 12 мин',
            progress: 80,
          },
          {
            posterUrl: '/api/v0/assets/by-global-id/gid_asset_203c7cf99a884ebf970c7519c49b4dd8/content',
            title: 'Наследники',
            subtitle: 'Сезон 1, серия 5',
            remainingTime: 'осталось 38 мин',
            progress: 20,
          },
        ]}
      />
      <CellGroup density="subscription" appearance="outlined" sidePadding="Default" spacingTop={8} spacingBottom={0}>
        <Cell
          title="Приостановить подписку"
          subtitle="на 1 месяц, бесплатно"
          actionType="buttonRight"
          buttonText="Приостановить"
          onAction={() => onAction?.()}
        />
      </CellGroup>
      <CandidateRetentionPrompt
        title=""
        subtitle=""
        primaryActionText="Сохранить подписку"
        onPrimaryAction={() => (onKeepSubscription ? onKeepSubscription() : window.history.back())}
        secondaryActionText="Отменить подписку"
        onSecondaryAction={() => onCancelSubscription?.()}
        secondaryTone="destructive"
        spacingTop={8}
        spacingBottom={6}
      />
      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export default RetentionConfirmScreen;
export { RetentionConfirmScreen };
