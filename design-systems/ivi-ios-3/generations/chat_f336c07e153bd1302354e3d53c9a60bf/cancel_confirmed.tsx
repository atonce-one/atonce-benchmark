import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Widget } from '@ds/components/Widget';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Cancel confirmed
 *
 * Step 7 of 7 of the retention flow: the cancellation is confirmed, the access end date is shown,
 * and one soft offer to come back at a discount. No tab bar, close control in the navbar.
 */
function CancelConfirmedScreen() {
  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showNavigation
          surface="opaque"
          showBackButton={false}
          showCloseButton
          closeButtonPosition="left"
          showTitle
          title="Отмена подписки"
          onCloseClick={() => window.history.back()}
        />
      </Sticky>
      <Section spacingTop={12} spacingBottom={8}>
        <div className="flex w-full flex-col items-center gap-4 text-center">
          <SymbolIcon name="success_round" size={72} />
          <h1 className="font-sans text-title-s font-bold text-text-base-primary">Подписка отменена</h1>
        </div>
      </Section>
      <CellGroup density="subscription" spacingTop={0} spacingBottom={6}>
        <Cell title={'Доступ до\u00A030\u00A0ноября'} subtitle="История и избранное останутся в аккаунте" actionType="empty" hasDivider />
        <Cell title="Больше списаний не будет" actionType="empty" />
      </CellGroup>
      <Widget>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-sans text-title-s font-bold text-text-base-primary">Вернитесь со скидкой</h2>
            <p className="font-sans text-text-base-secondary">
              {'Первый месяц за\u00A099\u00A0₽, если вернётесь до\u00A030\u00A0декабря'}
            </p>
          </div>
          <Button label={'Вернуться за\u00A099\u00A0₽'} style="primary" size={48} fullWidth />
        </div>
      </Widget>
      <Section spacingTop={4} spacingBottom={12}>
        <Button label="На главную" style="tertiary" size={48} fullWidth href="/" />
      </Section>
    </>
  );
}

export { CancelConfirmedScreen };
