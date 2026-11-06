import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateReviewThread } from './components/CandidateReviewThread';

const MATT_DAMON = '/api/v0/assets/by-global-id/gid_asset_bb3152b9787745aca56b145d067b8751/content';
const CASEY_AFFLECK = '/api/v0/assets/by-global-id/gid_asset_870542a020d247f880b5b502cf017d88/content';
const VIEWER_PHOTO = '/api/v0/assets/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content';

const ReviewsActorReplies = () => {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Оппенгеймер" size="small" />
            </Sticky>
            <CandidateReviewThread
                spacingTop={4}
                review={{
                    author: 'Марина К.',
                    avatarUrl: VIEWER_PHOTO,
                    rating: 9,
                    text: 'Три часа пролетели незаметно. Сцена испытания «Тринити» с полной тишиной — одна из самых сильных в кино за последние годы.',
                    date: '14 марта 2025',
                }}
                reply={{
                    actorName: 'Мэтт Деймон',
                    role: 'Лесли Гровс',
                    avatarUrl: MATT_DAMON,
                    text: 'Спасибо, Марина! На площадке эта тишина тоже ощущалась — мы все замерли вместе с героями.',
                    date: '15 марта 2025',
                }}
                helpfulCount={128}
                defaultVote="like"
                canReply={false}
            />
            <CandidateReviewThread
                review={{
                    author: 'Алексей Н.',
                    rating: 7,
                    text: 'Мощно, но тяжеловато: много имён и разговоров. Зато допрос в финале держит в напряжении до последней минуты.',
                    date: '2 марта 2025',
                }}
                reply={{
                    actorName: 'Кейси Аффлек',
                    role: 'Борис Паш',
                    avatarUrl: CASEY_AFFLECK,
                    text: 'Понимаю! Фильм лучше раскрывается при втором просмотре — детали складываются в картину.',
                    date: '4 марта 2025',
                }}
                helpfulCount={46}
                canReply={false}
            />
            <CandidateReviewThread
                review={{
                    author: 'Ольга С.',
                    rating: 8,
                    text: 'Генерал Гровс получился неожиданно человечным. Интересно, как актёр готовился к этой роли?',
                    date: 'Вчера',
                }}
                canReply
                replyAsActor={{ name: 'Мэтт Деймон', role: 'Лесли Гровс', avatarUrl: MATT_DAMON }}
                replyPlaceholder="Ответ от имени актёра"
                helpfulCount={12}
            />
            <Sticky side="bottom">
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
};

export { ReviewsActorReplies };
