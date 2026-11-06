import { useState } from 'react';
import { TabBarApp } from '@ds/components/TabBarApp';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { SeasonsAndEpisodes } from '@ds/components/SeasonsAndEpisodes';
import { SeriesMaterials } from '@ds/components/SeriesMaterials';
import { CastAndCrew } from '@ds/components/CastAndCrew';
import { RatingSection } from '@ds/components/RatingSection';
import { InfoLanguagesSubtitlesQuality } from '@ds/components/InfoLanguagesSubtitlesQuality';
import { SimilarContent } from '@ds/components/SimilarContent';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { TextArea } from '@ds/components/TextArea';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Series with comments
 *
 * Series detail layout: player, then title info with the primary "Watch" CTA,
 * then a compact threaded comments block (preview of top threads, expandable).
 */

type Reply = { id: string; author: string; time: string; text: string; likes: number };
type Thread = { id: string; author: string; time: string; text: string; likes: number; replies: Reply[] };

const PREVIEW_THREADS = 2;

const INITIAL_THREADS: Thread[] = [
    {
        id: 't1',
        author: 'Алексей',
        time: '2 часа назад',
        text: 'Пересматриваю уже третий раз, и всё равно каждая серия держит в напряжении. Брайан Крэнстон — гений.',
        likes: 24,
        replies: [
            { id: 'r1', author: 'Марина', time: '1 час назад', text: 'Согласна! Особенно сцена в пустыне во втором сезоне.', likes: 8 },
            { id: 'r2', author: 'Дмитрий', time: '45 минут назад', text: 'А мне больше всего нравится Джесси, его арка самая сильная.', likes: 5 },
        ],
    },
    {
        id: 't2',
        author: 'Ольга',
        time: 'вчера',
        text: 'Начала смотреть по совету друзей. Первая серия немного затянута, но дальше не оторваться.',
        likes: 11,
        replies: [
            { id: 'r3', author: 'Игорь', time: 'вчера', text: 'Дальше будет только лучше, обещаю.', likes: 3 },
        ],
    },
    {
        id: 't3',
        author: 'Сергей',
        time: '3 дня назад',
        text: 'Лучший сериал десятилетия, без вариантов.',
        likes: 42,
        replies: [],
    },
];

const pluralReplies = (n: number) => {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n}\u00a0ответ`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n}\u00a0ответа`;
    return `${n}\u00a0ответов`;
};

const pluralComments = (n: number) => {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n}\u00a0комментарий`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n}\u00a0комментария`;
    return `${n}\u00a0комментариев`;
};

const CommentBody = ({
    author,
    time,
    text,
    likes,
    liked,
    onLike,
    onReply,
    small,
}: {
    author: string;
    time: string;
    text: string;
    likes: number;
    liked: boolean;
    onLike: () => void;
    onReply: () => void;
    small?: boolean;
}) => (
    <div className="flex gap-3">
        <div
            className={[
                'flex shrink-0 items-center justify-center rounded-full bg-surface-base-plate font-medium text-text-base-primary',
                small ? 'size-6 text-footnote' : 'size-8 text-callout',
            ].join(' ')}
            aria-hidden="true"
        >
            {author.charAt(0)}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex items-baseline gap-2">
                <span className="text-callout font-medium text-text-base-primary">{author}</span>
                <span className="text-footnote text-text-base-secondary">{time}</span>
            </div>
            <p className="text-body text-text-base-primary">{text}</p>
            <div className="flex items-center gap-2">
                <Button style="tertiarySubtle" size={24} label="Ответить" onClick={onReply} />
                <Button
                    style={liked ? 'tertiary' : 'tertiarySubtle'}
                    size={24}
                    label={`Нравится · ${likes + (liked ? 1 : 0)}`}
                    ariaPressed={liked}
                    onClick={onLike}
                />
            </div>
        </div>
    </div>
);

function SeriesWithCommentsScreen() {
    const [favorite, setFavorite] = useState(false);
    const [notifications, setNotifications] = useState(false);
    const [threads, setThreads] = useState<Thread[]>(INITIAL_THREADS);
    const [openThreads, setOpenThreads] = useState<Record<string, boolean>>({});
    const [liked, setLiked] = useState<Record<string, boolean>>({});
    const [replyTo, setReplyTo] = useState<{ threadId: string; author: string } | null>(null);
    const [draft, setDraft] = useState('');
    const [showAll, setShowAll] = useState(false);

    const totalCount = threads.reduce((sum, t) => sum + 1 + t.replies.length, 0);
    const visibleThreads = showAll ? threads : threads.slice(0, PREVIEW_THREADS);
    const hiddenCount = threads.length - visibleThreads.length;

    const toggleLike = (id: string) => setLiked({ ...liked, [id]: !liked[id] });

    const submit = (value: string) => {
        const text = value.trim();
        if (!text) return;
        const id = `c${Date.now()}`;
        if (replyTo) {
            setThreads(
                threads.map((t) =>
                    t.id === replyTo.threadId
                        ? { ...t, replies: [...t.replies, { id, author: 'Вы', time: 'только что', text, likes: 0 }] }
                        : t,
                ),
            );
            setOpenThreads({ ...openThreads, [replyTo.threadId]: true });
        } else {
            setThreads([{ id, author: 'Вы', time: 'только что', text, likes: 0, replies: [] }, ...threads]);
        }
        setDraft('');
        setReplyTo(null);
    };

    return (
        <>
            <PlayerAndActions statusBarLayout="compact"
                variant="series"
                isFavorite={favorite}
                onFavoriteClick={() => setFavorite(!favorite)}
                onBack={() => window.history.back()}
                slides={[
                    { posterSrc: "/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg", videoSrc: "/asset-manager/ivi/ios/files/video/trailer.mp4" },
                    { posterSrc: "/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg" },
                    { posterSrc: "/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg" },
                    { posterSrc: "/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg" },
                    { posterSrc: "/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg" },
                ]}
                videoSrc="/asset-manager/ivi/ios/files/video/trailer.mp4"
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                progress={30}
            />

            <SeriesMetadataAndCta
                layout="detail"
                matchPercent={84}
                title="Во все тяжкие"
                overline="Сериал"
                rating="9.2"
                meta={["2008", "18+", "5\u00a0сезонов"]}
                genres={["Драма", "Криминал", "Триллер"]}
                description="Уолтер Уайт, учитель химии из Альбукерке, узнаёт о смертельном диагнозе и начинает варить метамфетамин, чтобы обеспечить семью. Осторожный семьянин шаг за шагом превращается в хладнокровного наркобарона."
                ctaTitle="Смотреть"
                ctaSubtitle="1 сезон 1 серия"
            />

            <Section spacingTop={4} spacingBottom={6} gap="Medium">
                <BlockHeader header="Комментарии" subheader={pluralComments(totalCount)} />

                <div className="flex flex-col gap-2">
                    {replyTo ? (
                        <div className="flex items-center justify-between gap-2 rounded-md bg-surface-base-plate px-3 py-2">
                            <span className="text-caption text-text-base-secondary">Ответ для {replyTo.author}</span>
                            <Button style="tertiarySubtle" size={24} label="Отмена" onClick={() => setReplyTo(null)} />
                        </div>
                    ) : null}
                    <TextArea
                        placeholder={replyTo ? `Ответ для ${replyTo.author}` : 'Написать комментарий'}
                        value={draft}
                        onChange={setDraft}
                        onSubmit={submit}
                        caption="Не раскрывайте сюжетные повороты"
                        submitAriaLabel="Отправить"
                        ariaLabel="Комментарий"
                    />
                </div>

                <div className="flex flex-col gap-5">
                    {visibleThreads.map((thread) => {
                        const isOpen = !!openThreads[thread.id];
                        return (
                            <div key={thread.id} className="flex flex-col gap-3">
                                <CommentBody
                                    author={thread.author}
                                    time={thread.time}
                                    text={thread.text}
                                    likes={thread.likes}
                                    liked={!!liked[thread.id]}
                                    onLike={() => toggleLike(thread.id)}
                                    onReply={() => setReplyTo({ threadId: thread.id, author: thread.author })}
                                />
                                {thread.replies.length > 0 ? (
                                    <div className="flex flex-col gap-3 pl-11">
                                        <div>
                                            <Button
                                                style="tertiary"
                                                size={24}
                                                label={isOpen ? 'Скрыть ответы' : `Показать ${pluralReplies(thread.replies.length)}`}
                                                onClick={() => setOpenThreads({ ...openThreads, [thread.id]: !isOpen })}
                                            />
                                        </div>
                                        {isOpen
                                            ? thread.replies.map((reply) => (
                                                  <CommentBody
                                                      key={reply.id}
                                                      small
                                                      author={reply.author}
                                                      time={reply.time}
                                                      text={reply.text}
                                                      likes={reply.likes}
                                                      liked={!!liked[reply.id]}
                                                      onLike={() => toggleLike(reply.id)}
                                                      onReply={() => setReplyTo({ threadId: thread.id, author: reply.author })}
                                                  />
                                              ))
                                            : null}
                                    </div>
                                ) : null}
                            </div>
                        );
                    })}
                </div>

                {threads.length > PREVIEW_THREADS ? (
                    <Button
                        style="tertiary"
                        size={40}
                        label={showAll ? 'Свернуть комментарии' : `Все обсуждения · ещё ${hiddenCount}`}
                        onClick={() => setShowAll(!showAll)}
                    />
                ) : null}
            </Section>

            <SeasonsAndEpisodes
                notificationText={notifications ? "Уведомления включены" : "Сообщить о новых сериях"}
                onNotify={() => setNotifications(!notifications)}
                layout="detail"
                seasons={[
                    { id: "s1", title: "1 сезон" },
                    { id: "s2", title: "2 сезон" },
                    { id: "s3", title: "3 сезон" },
                    { id: "s4", title: "4 сезон" },
                    { id: "s5", title: "5 сезон" },
                ]}
                activeIndex={0}
                episodes={[
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg", title: "1 серия", duration: "58 мин", isCurrent: true },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg", title: "2 серия", duration: "48 мин" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg", title: "3 серия", duration: "48 мин" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg", title: "4 серия", duration: "48 мин" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg", title: "5 серия", duration: "48 мин" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep6.jpg", title: "6 серия", duration: "47 мин" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep7.jpg", title: "7 серия", duration: "48 мин" },
                ]}
            />

            <CastAndCrew
                layout="detail"
                header="Актёры и создатели"
                people={[
                    { name: "Винс", surname: "Гиллиган", quantity: "Создатель", photoUrl: "/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content" },
                    { name: "Брайан", surname: "Крэнстон", quantity: "Актёр", photoUrl: "/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content" },
                    { name: "Аарон", surname: "Пол", quantity: "Актёр", photoUrl: "/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content" },
                    { name: "Анна", surname: "Ганн", quantity: "Актриса", photoUrl: "/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content" },
                    { name: "Дин", surname: "Норрис", quantity: "Актёр", photoUrl: "/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content" },
                    { name: "Боб", surname: "Оденкерк", quantity: "Актёр", photoUrl: "/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content" },
                ]}
            />

            <RatingSection layout="detail" rating={9.2} spectacularity={8.8} />

            <InfoLanguagesSubtitlesQuality
                layout="detail"
                languages="Английский, русский"
                subtitles="Английские, русские"
                qualities={["4K", "Full HD", "5.1"]}
            />

            <SeriesMaterials
                layout="detail"
                header="Трейлеры и доп. материалы"
                materials={[
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/trailer1.jpg", title: "Трейлер", duration: "2 мин" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/trailer2.jpg", title: "Тизер", duration: "50 сек" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg", title: "За кадром", duration: "8 мин" },
                ]}
            />

            <SimilarContent
                layout="detail"
                header="Похожее"
                posters={[
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/se7en_1995.jpg", textBadgeText: "Оригинал", textBadgeVariant: "hanoi" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/parasite_2019.jpg", textBadgeText: "Хит", textBadgeVariant: "madrid" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/city_of_god_2002.jpg" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/oldboy_2003.jpg" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/fight_club_1999.jpg" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/the_matrix_1999.jpg" },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { SeriesWithCommentsScreen };
