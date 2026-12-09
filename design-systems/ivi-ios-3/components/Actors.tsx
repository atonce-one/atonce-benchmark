import type { ReactNode } from 'react';
import { Avatar } from './Avatar';
import { DefaultIcon } from './DefaultIcon';
import type { ComponentVariants, ImagePath, PropMeta, Text } from './types';

type ActorsProps = {
    loading?: 'eager' | 'lazy';
    name: Text;
    surname: Text;
    quantity: Text;
    photo?: boolean;
    photoUrl?: ImagePath;
};

const LINE_CLASS = 'm-0 w-full truncate font-sans text-caption';

/**
 * Part, not a section. One ~72px card: a round photo above the name, surname and a credit; the tile inside a cast row, not the page hero.
 * Place it in the horizontal row inside CastAndCrew. Several cards in a preview are one part repeated, not a section of their own.
 * Copy one of these:
 * - With photo — <Actors name="Том" surname="Хэнкс" quantity="42 фильма" photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
 * - Placeholder — <Actors name="Без" surname="фото" quantity="5 ролей" photo={false} />.
 * @labels ivi, component
 */
const Actors = ({ loading = 'lazy', name, surname, quantity, photo = true, photoUrl }: ActorsProps) => (
    <div className="flex w-18 flex-col items-start gap-2">
        {photo ? (
            <Avatar size="flare" loading={loading} imageSrc={photoUrl || '/asset-manager/ivi/ios/files/images/person-photo.webp'} />
        ) : (
            <div className="flex size-18 shrink-0 items-center justify-center rounded-full bg-surface-base-plate *:size-9 *:opacity-56">
                <DefaultIcon name="person" size={40} />
            </div>
        )}
        <div className="flex w-full flex-col items-start">
            <p className={`${LINE_CLASS} font-medium text-text-base-primary-strong`}>{name}</p>
            <p className={`${LINE_CLASS} font-medium text-text-base-primary-strong`}>{surname}</p>
            <p className={`${LINE_CLASS} font-regular text-text-base-tertiary`}>{quantity}</p>
        </div>
    </div>
);

export const actorsMeta = {
    loading: { hidden: true },
    photo: { hidden: true },
    photoUrl: { hideable: true, label: 'Photo' },
    quantity: { label: 'Credit line' },
} satisfies PropMeta<ActorsProps>;

export const actorsVariants = [
    {
        name: 'With photo',
        element: (
            <Actors
                name="Том"
                surname="Хэнкс"
                quantity="42 фильма"
                photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png"
            />
        ),
    },
    { name: 'Placeholder', element: <Actors name="Без" surname="фото" quantity="5 ролей" photo={false} /> },
    {
        name: 'Long name truncated',
        element: <Actors name="Очень длинное" surname="Фамилия-Двойная" quantity="120 фильмов" photo={false} />,
    },
] satisfies ComponentVariants;

const PREVIEW_PHOTO = '/asset-manager/ivi/ios/files/images/avatar-preview.png';

const PreviewGroup = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="font-sans text-callout leading-preview-label font-medium text-text-base-tertiary">{title}</span>
        <div className="flex flex-wrap items-start gap-6">{children}</div>
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-6">
        <PreviewGroup title="With photo">
            <Actors name="Том" surname="Хэнкс" quantity="42 фильма" photoUrl={PREVIEW_PHOTO} />
            <Actors name="Эмма" surname="Стоун" quantity="18 фильмов" photoUrl={PREVIEW_PHOTO} />
        </PreviewGroup>
        <PreviewGroup title="Placeholder">
            <Actors name="Без" surname="фото" quantity="5 ролей" photo={false} />
            <Actors name="Очень длинное" surname="Фамилия-Двойная" quantity="120 фильмов" photo={false} />
        </PreviewGroup>
    </div>
);

export { Actors };
export { Preview as ActorsPreview };
