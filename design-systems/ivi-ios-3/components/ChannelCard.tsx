import type { ComponentVariants, ImagePath, Multiline, PropMeta, Text } from '@ds/components/types';

type ChannelCardProps = {
    logoSrc: ImagePath;
    name: Text;
    program: Text;
    description?: Multiline;
    meta?: Text;
};

/**
 * Part, not a section. One TV-channel card: a logo plate, the channel name, the current program and a short note; not a poster and not a live still.
 * Search puts two of these under «Телеканалы и передачи». Do not replace them with a letter tile.
 * Copy one of these:
 * - CTC — <ChannelCard logoSrc="/asset-manager/ivi/ios/files/images/screens/channel_ctc.png" name="СТС" program="Миллиардер Бобби" meta="Большие и маленькие, 6+" />.
 * @labels ivi, component
 */
const ChannelCard = ({ logoSrc, name, program, description, meta }: ChannelCardProps) => (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
        <img src={logoSrc} alt="" className="block h-16 w-full rounded-lg object-cover" />
        <div className="flex flex-col gap-1">
            <p className="m-0 truncate font-sans text-subtitle font-bold text-text-base-primary">{name}</p>
            <p className="m-0 truncate font-sans text-caption font-medium text-text-base-primary">{program}</p>
            {description ? (
                <p className="m-0 line-clamp-4 font-sans text-caption text-text-base-secondary">{description}</p>
            ) : null}
            {meta ? <p className="m-0 truncate font-sans text-micro text-text-base-secondary">{meta}</p> : null}
        </div>
    </div>
);

export const channelCardMeta = {
    logoSrc: { label: 'Logo' },
    name: { label: 'Channel' },
    program: { label: 'Program' },
    description: { label: 'Note' },
    meta: { label: 'Meta' },
} satisfies PropMeta<ChannelCardProps>;

export const channelCardVariants = [
    {
        name: 'CTC',
        element: (
            <ChannelCard
                logoSrc="/asset-manager/ivi/ios/files/images/screens/channel_ctc.png"
                name="СТС"
                program="Миллиардер Бобби"
                description="Аксельрод попадает под прицел амбициозного прокурора Чака Роудса"
                meta="Большие и маленькие, 6+"
            />
        ),
    },
] satisfies ComponentVariants;

export { ChannelCard };
export default ChannelCard;
