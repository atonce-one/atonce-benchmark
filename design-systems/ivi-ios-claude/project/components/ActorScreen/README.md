A screen of the product, composed from this system's components: `actor.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { Navbar } from './components/Navbar';
import { TabBarApp } from './components/TabBarApp';
import { ActorHeader } from './components/ActorHeader';
import { Filmography } from './components/Filmography';
import { Sticky } from './components/Sticky';

/**
 * ## Page: Actor
 *
 * Person filmography surface. The top chrome (`Navbar showStatusBar`) is pinned via `Sticky side="top"`; the bottom `TabBarApp` via
 * `Sticky side="bottom"`. The body is a flat stack of content sections:
 * `ActorHeader` (avatar + name + role) followed by `Filmography`
 * (role tabs + poster grid).
 */

function ActorScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar />
            </Sticky>

            <ActorHeader
                name="Квентин Дюпьё"
                role="Фильмография"
                imageSrc="/asset-manager/ivi/ios/files/actors/brad_pitt.jpg"
            />

            <Filmography
                tabs={[{ id: "1", title: "Актёр" }, { id: "2", title: "Оператор" }, { id: "3", title: "Сценарист" }, { id: "4", title: "Монтажёр" }]}
                activeIndex={0}
                movies={[
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/parasite_2019.jpg", ageValue: "18+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/oldboy_2003.jpg", ageValue: "18+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/city_of_god_2002.jpg", ageValue: "18+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/whiplash_2014.jpg", ageValue: "16+" },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp
                    activeIndex={1}
                    showGradient
                />
            </Sticky>
        </>
    );
}

export { ActorScreen };
```
