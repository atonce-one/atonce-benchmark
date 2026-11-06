import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateActorSwipeDeck } from './components/CandidateActorSwipeDeck';

const PROFILES = [
    {
        id: 'hannah',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5b3e463ad4ce470b8e8ea7d6ac2b0df5/content',
        name: 'Анна',
        age: 27,
        role: 'Актриса · романтическая героиня',
        knownFor: ['«Тихий берег»', '«Письма в июль»'],
        tags: ['Чехов', 'Танго'],
        isMatch: true,
    },
    {
        id: 'colton',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_810a0b43f7804ed6af83d844ed2fa258/content',
        name: 'Кирилл',
        age: 34,
        role: 'Актёр · герой боевиков',
        knownFor: ['«Последний рубеж»', '«Огненный рейс»'],
        tags: ['Ищу партнёра по жизни', 'Каскадёрство', 'Бокс'],
    },
    {
        id: 'hitoe',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cb8dca91253f4e74b5d6a6e43fe81452/content',
        name: 'Юки',
        age: 31,
        role: 'Актриса · драма, характерные роли',
        knownFor: ['«Сад камней»', '«Утро в Киото»'],
        tags: ['Нуар', 'Фестивали'],
    },
    {
        id: 'jacob',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b5ab1a6463394442a064f4266b3240ea/content',
        name: 'Яков',
        age: 29,
        role: 'Актёр · комедия, импровизация',
        knownFor: ['«Соседи по счастью»', '«Стендап на крыше»'],
        tags: ['Ищу партнёра по жизни', 'Импровизация', 'Гитара'],
        isMatch: true,
    },
    {
        id: 'alona',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c1b5c8c0ad294b659cab9cca99920130/content',
        name: 'Алёна',
        age: 25,
        role: 'Актриса · фэнтези, приключения',
        knownFor: ['«Хроники Севера»'],
        tags: ['Фехтование', 'Йога'],
    },
    {
        id: 'jeremy',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1294f28da62c4a82b3d0f652cf99744e/content',
        name: 'Георгий',
        age: 42,
        role: 'Актёр · драма, антагонисты',
        knownFor: ['«Наследники»', '«Совет директоров»'],
        tags: ['Ищу партнёра по жизни', 'Шекспир', 'Шахматы'],
    },
];

function ActorDatingScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton={false}
                    showTitle
                    title="Кастинг сердец"
                    showExtraButton
                    extraButtonIcon="filter"
                />
            </Sticky>

            <CandidateActorSwipeDeck
                profiles={PROFILES}
                cardHeight={520}
                knownForLabel="Известные роли"
                likeStampLabel="НРАВИТСЯ"
                skipStampLabel="НЕТ"
                emptyTitle="Анкеты закончились — новые актёры скоро выйдут на сцену."
                emptyText=""
                emptyActionLabel="Начать заново"
                matchActionLabel="Написать"
                spacingTop={2}
                spacingBottom={12}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export default ActorDatingScreen;
export { ActorDatingScreen };
