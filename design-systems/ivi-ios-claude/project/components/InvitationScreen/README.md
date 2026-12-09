A screen of the product, composed from this system's components: `invitation.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { Artwork } from './components/Artwork';
import { BlockHeader } from './components/BlockHeader';
import { Button } from './components/Button';
import { DefaultIcon } from './components/DefaultIcon';
import { Navbar } from './components/Navbar';
import { Section } from './components/Section';
import { Sticky } from './components/Sticky';

/**
 * ## Page: Invitation
 *
 * The success state after a family invite. The artboard is named «Нет больше мест»;
 * the visible screen is «Приглашение отправлено». One button is pinned to the bottom.
 * Figma CvICJ6QjAEFyHmhbLlVdzo, node 1:12243.
 */
export function InvitationScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="transparent"
                    showBackButton={false}
                    showExtraButton
                    extraButtonIcon="close"
                />
            </Sticky>

            <Artwork
                imageSrc="/asset-manager/ivi/ios/files/images/screens/invitation_check.png"
                alt=""
                frame="mark"
                spacingTop={4}
                spacingBottom={2}
            />

            <Section gap="Tight" spacingBottom={6}>
                <BlockHeader header="Приглашение отправлено" size="page" arrowMode="none" />
                <BlockHeader
                    header="Пусть близкий перейдёт по ссылке в СМС, чтобы принять приглашение"
                    size="elsys"
                    arrowMode="none"
                />
                <Button assetOnly={false}
                    style="tertiarySubtle"
                    size="32"
                    textAlign="left"
                    label="Отправить ссылку в мессенджер"
                    iconMode="withIcon"
                    icon={<DefaultIcon bg="light" name="share" size={20} />}
                />
            </Section>

            <Sticky side="bottom">
                <Section spacingTop={2} spacingBottom={4}>
                    <Button style="primary" size={48} fullWidth label="Открыть Ленту" />
                </Section>
            </Sticky>
        </>
    );
}
```
