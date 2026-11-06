import { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { GradeIcon } from '@ds/components/GradeIcon';
import { Button } from '@ds/components/Button';
import { BlockHeader } from '@ds/components/BlockHeader';
import { UserReview } from '@ds/components/UserReview';
import { TextArea } from '@ds/components/TextArea';
import { CandidateStarRating } from './components/CandidateStarRating';

/**
 * ## Page: Review detail
 *
 * Full review of a film with likes and a comment thread. Navbar pinned on top,
 * comment field pinned at the bottom.
 */
function ReviewDetailScreen() {
    const [liked, setLiked] = useState(false);
    const [comment, setComment] = useState('');
    const likes = liked ? 129 : 128;

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    onBackClick={() => window.history.back()}
                    showTitle
                    title="Рецензия"
                />
            </Sticky>

            <Section spacingTop={4} spacingBottom={2}>
                <BroadPosterBlock
                    posterImage="/asset-manager/ivi/ios/files/posters/parasite_2019.jpg"
                    title="Паразиты"
                    subtitle="2019"
                    showDownload={false}
                    showAgeBadge={false}
                />
            </Section>

            <Section spacingTop={2} spacingBottom={2}>
                <Cell
                    title="Анна Короткова"
                    subtitle="Посмотрела 12 марта"
                    leftSideType="avatar"
                    leftSide={
                        <Avatar
                            imageSrc="/api/v0/assets/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content"
                            alt="Анна Короткова"
                        />
                    }
                    trailingView={
                        <span className="flex items-center gap-2">
                            <CandidateStarRating value={4.5} size={16} />
                            <GradeIcon name="heart_solid" size={16} />
                        </span>
                    }
                />
            </Section>

            <Section spacingTop={2} spacingBottom={4} gap="Medium">
                <p className="text-body-relaxed text-text-base-primary">
                    Пон Джун Хо начинает как социальную комедию: бедная семья Ким по одному
                    проникает в дом богатых Пак, и первые сорок минут смотришь это как
                    остроумную аферу. Каждая сцена выстроена с почти музыкальной точностью
                    — лестницы, окна, ливень работают на сюжет не хуже диалогов.
                </p>
                <p className="text-body-relaxed text-text-base-primary">
                    А потом фильм проваливается в подвал — буквально и жанрово. Комедия
                    становится триллером, триллер — трагедией, и ни один переход не
                    кажется натянутым. Сон Кан Хо играет отца так, что его молчание в
                    финале страшнее любого крика.
                </p>
                <p className="text-body-relaxed text-text-base-primary">
                    Это кино не про плохих богатых и хороших бедных. Оно про запах,
                    который не отмыть, и про лестницу, по которой никто не поднимается.
                    Полбалла снимаю только за то, что после титров ещё неделю не
                    отпускает.
                </p>
                <Button
                    style="secondaryOverlay"
                    size={40}
                    iconMode="withIcon"
                    icon={<GradeIcon name={liked ? 'heart_solid' : 'heart'} size={20} />}
                    label={`${likes} лайков`}
                    ariaPressed={liked}
                    onClick={() => setLiked(!liked)}
                />
            </Section>

            <Section spacingTop={4} spacingBottom={6} gap="Small">
                <BlockHeader header="Комментарии · 12" />
                <UserReview
                    type="comment"
                    author="Михаил Лебедев"
                    avatarUrl="/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content"
                    description="Про запах точно подмечено. Сцена в машине, где Пак морщится, — для меня главный момент фильма."
                    date="2024-03-13"
                />
                <UserReview
                    type="comment"
                    author="Ольга Сафонова"
                    avatarUrl="/api/v0/assets/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content"
                    description="Согласна про смену жанров. Пересматривала второй раз — и заметила, сколько всего режиссёр прячет в первой половине."
                    date="2024-03-13"
                />
                <UserReview
                    type="comment"
                    author="Денис Орлов"
                    avatarUrl="/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content"
                    description="А мне финал показался слишком прямолинейным. Но рецензия отличная, захотелось пересмотреть."
                    date="2024-03-14"
                />
            </Section>

            <Sticky side="bottom">
                <Section spacingTop={2} spacingBottom={4} background="Primary">
                    <TextArea
                        placeholder="Написать комментарий"
                        ariaLabel="Написать комментарий"
                        submitAriaLabel="Отправить"
                        value={comment}
                        onChange={setComment}
                        onSubmit={() => setComment('')}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export default ReviewDetailScreen;
export { ReviewDetailScreen };
