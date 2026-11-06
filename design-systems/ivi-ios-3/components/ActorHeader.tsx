import { Avatar } from './Avatar';
import { Section } from './Section';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type ActorHeaderProps = {
    name?: Text;
    role?: Text;
    imageSrc?: ImagePath;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

/**
 * Section. One person's hero: a large round photo beside the name and role, across the width; not a row of many people.
 * Stands once at the top of a person page. Do not confuse it with the narrow Actors card or with the CastAndCrew shelf.
 * Copy one of these:
 * - Default — <ActorHeader />.
 * - Without role — <ActorHeader role="" />.
 * @labels ivi, section
 */
const ActorHeader = ({
    name = 'Quentin Dupieux',
    role = 'Filmography',
    imageSrc = '/asset-manager/ivi/ios/files/actors/brad_pitt.jpg',
    spacingTop = 2,
    spacingBottom = 5,
}: ActorHeaderProps) => (
    <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="None">
        <div className="flex flex-row items-center gap-4 font-sans">
            <Avatar size="flare" imageSrc={imageSrc} />
            <div className="flex flex-col gap-0.5">
                <span className="text-title-s font-bold text-text-base-primary">{name}</span>
                <span className="text-body font-regular text-text-base-tertiary">{role}</span>
            </div>
        </div>
    </Section>
);

export const actorHeaderMeta = {
    role: { hideable: true },
    imageSrc: { hideable: true, label: 'Photo' },
} satisfies PropMeta<ActorHeaderProps>;

export const actorHeaderVariants = [
    { name: 'Default', element: <ActorHeader /> },
    { name: 'Russian name', element: <ActorHeader name="Ирина Старшенбаум" role="Актриса" /> },
    { name: 'Long role', element: <ActorHeader name="Илья Ермолов" role="Режиссёр, сценарист, продюсер" /> },
    { name: 'Without role', element: <ActorHeader name="Сергей Гилёв" role="" /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <ActorHeader />
    </div>
);

export { ActorHeader };
export { Preview as ActorHeaderPreview };
