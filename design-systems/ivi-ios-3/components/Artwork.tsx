import { Section } from '@ds/components/Section';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from '@ds/components/types';

type ArtworkFrame = 'bleed' | 'mark';

type ArtworkProps = {
    imageSrc: ImagePath;
    alt?: Text;
    frame?: ArtworkFrame;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

/**
 * Section. One full-width picture and nothing else; not a poster card and not a promo with a title on top.
 * Offer, invitation and the login keyboard use it for a picture the other components do not draw.
 * Copy one of these:
 * - Price — <Artwork imageSrc="/asset-manager/ivi/ios/files/images/screens/offer_price.png" alt="2390 ₽" />.
 * @labels ivi, section
 */
const FRAME_CLASS: Record<ArtworkFrame, string> = {
    bleed: 'block w-full',
    mark: 'mx-auto block size-avatar-124 object-contain',
};

const Artwork = ({ imageSrc, alt = '', frame = 'bleed', spacingTop = 0, spacingBottom = 0 }: ArtworkProps) => (
    <Section sidePadding="None" spacingTop={spacingTop} spacingBottom={spacingBottom} gap="None">
        <img src={imageSrc} alt={alt} className={FRAME_CLASS[frame]} />
    </Section>
);

export const artworkMeta = {
    imageSrc: { label: 'Picture' },
    alt: { label: 'Description' },
    frame: { label: 'Frame' },
} satisfies PropMeta<ArtworkProps>;

export const artworkVariants = [
    {
        name: 'Price',
        element: <Artwork imageSrc="/asset-manager/ivi/ios/files/images/screens/offer_price.png" alt="2390 ₽" />,
    },
    {
        name: 'Check',
        element: <Artwork imageSrc="/asset-manager/ivi/ios/files/images/screens/invitation_check.png" alt="" />,
    },
] satisfies ComponentVariants;

export { Artwork };
export default Artwork;
