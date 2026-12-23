A screen of the product, composed from this system's components: `support.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { BlockHeader } from './components/BlockHeader';
import { Button } from './components/Button';
import { Cell } from './components/Cell';
import { CellGroup } from './components/CellGroup';
import { DefaultIcon } from './components/DefaultIcon';
import { Navbar } from './components/Navbar';
import { Section } from './components/Section';
import { Sticky } from './components/Sticky';
import { TabBarApp } from './components/TabBarApp';

/**
 * ## Page: Support
 *
 * Four support rows, the build line, and the tab bar.
 * Figma CvICJ6QjAEFyHmhbLlVdzo, node 1:16212.
 */
function SupportScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="transparent" showBackButton />
            </Sticky>
            <Section spacingTop={0} spacingBottom={4} gap="None">
                <BlockHeader header="Поддержка" size="pageLarge" />
            </Section>

            <CellGroup spacingBottom={4}>
                <Cell
                    title="Частые вопросы"
                    actionType="shevron"
                    iconSize={20}
                    leftSide={<DefaultIcon name="help" size={20} />}
                    hasDivider
                />
                <Cell
                    title="Чат с поддержкой"
                    actionType="shevron"
                    iconSize={20}
                    leftSide={<DefaultIcon name="support" size={20} />}
                />
            </CellGroup>
            <CellGroup spacingBottom={4}>
                <Cell
                    title="Отправить лог"
                    actionType="shevron"
                    iconSize={20}
                    leftSide={<DefaultIcon name="attach" size={20} />}
                />
            </CellGroup>
            <CellGroup spacingBottom={4}>
                <Cell
                    title="Восстановить покупки"
                    actionType="shevron"
                    iconSize={20}
                    leftSide={<DefaultIcon name="refresh" size={20} />}
                />
            </CellGroup>

            <Section spacingBottom={6}>
                <BlockHeader
                    header="id 1673529897"
                    subheader="vid 194ae9136e7652ea5ac192f5d924aa59 · Версия приложения 24.9.3"
                    size="group"
                    arrowMode="none"
                />
            </Section>

            <Section spacingBottom={4}>
                <Button
                    style="tertiary"
                    size={40}
                    fullWidth
                    label="Удалить"
                    iconMode="withIcon"
                    icon={<DefaultIcon name="delete" size={20} />}
                />
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={4} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}

export { SupportScreen };
```
