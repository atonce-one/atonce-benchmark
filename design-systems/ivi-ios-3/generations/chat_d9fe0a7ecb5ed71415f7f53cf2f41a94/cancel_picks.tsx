import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

function CancelPicksScreen() {
    const openTitle = (id: string) => {
        // Заглушка: открытие карточки тайтла
        void id;
    };

    const goTo = (pageId: string) => {
        if (typeof window !== 'undefined') {
            window.location.href = `./${pageId}`;
        }
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton onBackClick={() => goTo('cancel_reason')} />
            </Sticky>

            <Section spacingTop={4} spacingBottom={2}>
                <BlockHeader
                    header="Мы подобрали для вас"
                    subheader="По вашей истории просмотров"
                    size="page"
                    composition="chep"
                    arrowMode="none"
                />
            </Section>

            <PosterShelf
                header="Продолжить сериал и скорые премьеры"
                spacingTop={4}
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content',
                        textBadgeText: '2 сезон',
                        onClick: () => openTitle('the_last_of_us'),
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4b3efec047df45e5bc4b7970011fb3fb/content',
                        textBadgeText: 'Скоро',
                        onClick: () => openTitle('severance'),
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c93a83a506fa4ea69b8efacc0bf5dffb/content',
                        textBadgeText: 'Новая серия',
                        onClick: () => openTitle('the_bear'),
                    },
                ]}
            />

            <PosterShelf
                header="Только на Иви"
                spacingTop={4}
                spacingBottom={4}
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_28c55a0204454775aa484a7ed30d4d08/content',
                        subscriptionBadgeBrand: 'ivi',
                        onClick: () => openTitle('squid_game'),
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_12defe962c46477fb62161e0d14c269a/content',
                        subscriptionBadgeBrand: 'ivi',
                        onClick: () => openTitle('lysiy_nyan'),
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content',
                        subscriptionBadgeBrand: 'ivi',
                        onClick: () => openTitle('shogun'),
                    },
                ]}
            />

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={4} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Смотреть сейчас"
                        onClick={() => openTitle('the_last_of_us')}
                    />
                    <Button
                        style="player"
                        size={48}
                        fullWidth
                        label="Всё равно отменить"
                        onClick={() => goTo('cancel_confirm')}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { CancelPicksScreen };
