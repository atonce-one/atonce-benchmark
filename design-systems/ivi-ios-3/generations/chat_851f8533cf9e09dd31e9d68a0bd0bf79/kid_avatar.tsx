import React, { useState } from 'react';
import { Sheet } from '@ds/components/Sheet';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { AvatarPillar } from '@ds/components/AvatarPillar';
import { Button } from '@ds/components/Button';

function goTo(pageId: string) {
    if (typeof window !== 'undefined') {
        window.location.href = `./${pageId}`;
    }
}

function KidAvatarScreen() {
    const [selected, setSelected] = useState<string>('kitten_gav');

    return (
        <Sheet
            top={
                <Navbar
                    showStatusBar
                    showBackButton
                    backButtonText="Назад"
                    onBackClick={() => goTo('kid_age')}
                />
            }
        >
            <Section spacingTop={4} spacingBottom={8} gap="Wide">
                <BlockHeader header="Выберите аватар" size="section" arrowMode="none" />
                <div className="grid grid-cols-3 gap-y-6 justify-items-center">
                    <AvatarPillar
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_f47a263839c04719acfe34ccf7ab03d5/content"
                        title="Медведь"
                        value="masha_bear"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={'masha_bear' === selected}
                        onClick={() => setSelected('masha_bear')}
                    />
                    <AvatarPillar
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_490071a1a95b45d997dff7be94864fdb/content"
                        title="Котёнок Гав"
                        value="kitten_gav"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={'kitten_gav' === selected}
                        onClick={() => setSelected('kitten_gav')}
                    />
                    <AvatarPillar
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_25b54f882f4a4d3896e06ead2d8e787f/content"
                        title="Львёнок"
                        value="lion_cub"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={'lion_cub' === selected}
                        onClick={() => setSelected('lion_cub')}
                    />
                    <AvatarPillar
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_be9c285723a34ed2929a730f0db13d9c/content"
                        title="Корова"
                        value="orange_cow"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={'orange_cow' === selected}
                        onClick={() => setSelected('orange_cow')}
                    />
                    <AvatarPillar
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_2c2e0bd112a9406cac701f5c8710127f/content"
                        title="Малышарик"
                        value="malyshariki"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={'malyshariki' === selected}
                        onClick={() => setSelected('malyshariki')}
                    />
                    <AvatarPillar
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_e7697aea83e64dc9bd911960319fdcd5/content"
                        title="Друг"
                        value="favorite"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={'favorite' === selected}
                        onClick={() => setSelected('favorite')}
                    />
                </div>
                <Button
                    style="primary"
                    size={48}
                    fullWidth
                    label="Готово"
                    onClick={() => goTo('kid_profile')}
                />
            </Section>
        </Sheet>
    );
}

export default KidAvatarScreen;
export { KidAvatarScreen };
