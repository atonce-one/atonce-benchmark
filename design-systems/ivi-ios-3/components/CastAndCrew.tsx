import { Actors } from './Actors';
import { BlockHeader } from './BlockHeader';
import { Section } from './Section';
import type { ComponentVariants, ImagePath, PropMeta, Text } from './types';

type Person = {
    name: Text;
    surname: Text;
    quantity: Text;
    photoUrl: ImagePath;
};

type CastAndCrewLayout = 'default' | 'detail';

type CastAndCrewProps = {
    layout?: CastAndCrewLayout;
    header?: Text;
    people?: Person[];
};

const defaultPeople: Person[] = [
    { name: 'Ilya', surname: 'Ermolov', quantity: 'Director', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
    { name: 'Irina', surname: 'Starshenbaum', quantity: 'Actor', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
    { name: 'Sergey', surname: 'Gilev', quantity: 'Actor', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
    { name: 'Pavel', surname: 'Priluchny', quantity: 'Actor', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
    { name: 'Victoria', surname: 'Isakova', quantity: 'Actor', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
    { name: 'Pavel', surname: 'Popov', quantity: 'Actor', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
    { name: 'Tatiana', surname: 'Yakhina', quantity: 'Actor', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
    { name: 'Igor', surname: 'Mirkurbanov', quantity: 'Actor', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
];

const SCROLL_GAP_CLASS: Record<CastAndCrewLayout, string> = {
    default: 'gap-3',
    detail: 'gap-2',
};

/**
 * Section. Full-width cast shelf: a heading over a sideways scroll of Actors cards; not the one-person hero and not a single card.
 * The cast-and-crew shelf on a title page. Do not replace it with ActorHeader or with one Actors card.
 * Copy one of these:
 * - Default — <CastAndCrew />.
 * - Detail — <CastAndCrew layout="detail" />.
 * - Without heading — <CastAndCrew header="" />.
 * @labels ivi, section
 */
const CastAndCrew = ({ layout = 'default', header = 'Cast & Crew', people = defaultPeople }: CastAndCrewProps) => (
    <Section spacingTop={layout === 'detail' ? 0 : 6} spacingBottom={layout === 'detail' ? 8 : 6} gap={layout === 'detail' ? 'Medium' : 'Small'}>
        <div>
            <BlockHeader header={header} size={layout === 'detail' ? 'section' : 'elkas'} composition="tebhat" arrowMode="none" />
        </div>
        <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
            <div className={`flex w-full flex-row items-start overflow-x-auto *:shrink-0 *:snap-start *:first:ml-4 *:last:mr-4 ${SCROLL_GAP_CLASS[layout]}`}>
                {people.map((person, index) => (
                    <Actors
                        key={index}
                        name={person.name}
                        surname={person.surname}
                        quantity={person.quantity}
                        photo
                        photoUrl={person.photoUrl}
                    />
                ))}
            </div>
        </Section>
    </Section>
);

export const castAndCrewMeta = {
    header: { hideable: true },
} satisfies PropMeta<CastAndCrewProps>;

export const castAndCrewVariants = [
    { name: 'Default', element: <CastAndCrew /> },
    { name: 'Detail', element: <CastAndCrew layout="detail" /> },
    {
        name: 'Russian cast',
        element: (
            <CastAndCrew
                header="Актёры и создатели"
                people={[
                    { name: 'Илья', surname: 'Ермолов', quantity: 'Режиссёр', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
                    { name: 'Ирина', surname: 'Старшенбаум', quantity: 'Актриса', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
                    { name: 'Сергей', surname: 'Гилёв', quantity: 'Актёр', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
                    { name: 'Павел', surname: 'Прилучный', quantity: 'Актёр', photoUrl: '/asset-manager/ivi/ios/files/images/avatar-preview.png' },
                ]}
            />
        ),
    },
    { name: 'Without heading', element: <CastAndCrew header="" /> },
] satisfies ComponentVariants;

const PREVIEW_PHOTO = '/asset-manager/ivi/ios/files/images/avatar-preview.png';

const Preview = () => {
    const previewPeople = defaultPeople.map((person) => ({ ...person, photoUrl: PREVIEW_PHOTO }));
    return (
        <div className="bg-surface-base-page">
            <CastAndCrew people={previewPeople} />
            <CastAndCrew layout="detail" people={previewPeople} />
        </div>
    );
};

export { CastAndCrew };
export { Preview as CastAndCrewPreview };
