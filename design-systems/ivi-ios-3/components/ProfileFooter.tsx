import { Button } from './Button';
import { Section } from './Section';
import { cssUrl, runtimeVars } from './internal/runtime';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type ProfileFooterProps = {
    label?: Text;
    iconSrc?: ImagePath;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

/**
 * Section, bottom of the profile page only. A full-width coloured sign-out button; not a stack of menu tiles.
 * The bottom of the profile. Do not put it in the middle, and do not use it instead of ProfileMenu.
 * Copy one of these:
 * - Sign out — <ProfileFooter />.
 * - Delete account — <ProfileFooter spacingTop={4} spacingBottom={4} />.
 * @labels ivi, section
 */
const ProfileFooter = ({
    label = "Sign Out",
    iconSrc = "/asset-manager/ivi/ios/files/profile_images/exit_16.svg",
    spacingTop = 0,
    spacingBottom = 0,
}: ProfileFooterProps) => (
    <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="None">
        <div className="flex flex-col gap-3">
            <div className="*:text-text-brand-primary *:hover:bg-profile-footer-hover-bg *:hover:text-surface-brand-soft">
                <Button
                    style="setada"
                    size="goro"
                    iconMode="withIcon"
                    icon={
                        <span
                            aria-hidden="true"
                            className="inline-block size-4 bg-current mask-runtime-image"
                            style={runtimeVars({ image: cssUrl(iconSrc) })}
                        />
                    }
                    label={label}
                />
            </div>
        </div>
    </Section>
);

export const profileFooterMeta = {
    label: { label: 'Button' },
    iconSrc: { label: 'Icon' },
} satisfies PropMeta<ProfileFooterProps>;

export const profileFooterVariants = [
    { name: 'Sign out', element: <ProfileFooter /> },
    { name: 'Russian copy', element: <ProfileFooter label="Выйти" /> },
    { name: 'Delete account', element: <ProfileFooter label="Удалить аккаунт" spacingTop={4} spacingBottom={4} /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <ProfileFooter />
    </div>
);

export { ProfileFooter };
export { Preview as ProfileFooterPreview };
