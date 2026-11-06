import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateActorSwipeDeck } from './components/CandidateActorSwipeDeck';

/**
 * ## Page: Знакомства актёров
 *
 * Стопка анкет: смахнуть влево — «Нет», вправо — «Нравится». Взаимная симпатия показывает плашку совпадения.
 */
function ActorDatingScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton={false}
                    showTitle
                    title="Знакомства"
                    showExtraButton
                    extraButtonIcon="filter"
                />
            </Sticky>
            <CandidateActorSwipeDeck
                spacingTop={2}
                spacingBottom={6}
                emptyText="Анкеты закончились — новые актёры уже в гримёрке."
                restartLabel="Начать заново"
                matchTitle="Это совпадение!"
                matchButtonLabel="Смотреть дальше"
                profiles={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4f086837d1784a44b7f768abb6d78bf7/content',
                        name: 'Вера Лунина',
                        age: 38,
                        role: 'Драматическая актриса',
                        knownFor: 'Тихий берег · Последний поезд на Харбин',
                        isMatch: true,
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1294f28da62c4a82b3d0f652cf99744e/content',
                        name: 'Матвей Орлов',
                        age: 46,
                        role: 'Характерный актёр',
                        knownFor: 'Наследство · Дело о семи ключах',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_a478bf2190e9418a96108e8d8332cefb/content',
                        name: 'Алиса Грей',
                        age: 24,
                        role: 'Героиня сериалов',
                        knownFor: 'Старшая школа · Лето без связи',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_69511a2120ba4ca4a4d5ee7bc38268bd/content',
                        name: 'Ли Чан Мин',
                        age: 52,
                        role: 'Комедийный актёр',
                        knownFor: 'Семейный ужин · Курьер',
                        isMatch: true,
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_64bd6eb1c3464b96bfec3ae573f24029/content',
                        name: 'Камила Райс',
                        age: 44,
                        role: 'Актриса нуара',
                        knownFor: 'Город дождей · Ночная смена',
                    },
                ]}
            />
            <Sticky side="bottom">
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export { ActorDatingScreen };
