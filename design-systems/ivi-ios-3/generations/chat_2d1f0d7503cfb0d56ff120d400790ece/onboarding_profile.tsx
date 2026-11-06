import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { AvatarPillar } from '@ds/components/AvatarPillar';
import { Input } from '@ds/components/Input';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Button } from '@ds/components/Button';

export default function OnboardingProfileScreen() {
    const [avatar, setAvatar] = useState('kitten');
    const [name, setName] = useState('');

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle={false} onBackClick={() => {}} />
            </Sticky>

            <Section spacingTop={4} gap="Wide">
                <BlockHeader
                    size="pageLarge"
                    composition="chep"
                    header="Создайте профиль"
                    subheader="Выберите аватар и имя — так вас будет проще узнать"
                />
                <div className="flex flex-wrap gap-4">
                    <AvatarPillar
                        title="Котэ"
                        value="kitten"
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_a3129db50b33436bb3702a73fddc4f8d/content"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={avatar === 'kitten'}
                        onClick={() => setAvatar('kitten')}
                    />
                    <AvatarPillar
                        title="Китти"
                        value="kitty"
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_533931549c0e4b4283531fbc2afda052/content"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={avatar === 'kitty'}
                        onClick={() => setAvatar('kitty')}
                    />
                    <AvatarPillar
                        title="Тайо"
                        value="tayo"
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_ab9fef205e4d451f80cfc338fc330932/content"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={avatar === 'tayo'}
                        onClick={() => setAvatar('tayo')}
                    />
                    <AvatarPillar
                        title="Взрослый"
                        value="adult"
                        letter="В"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={avatar === 'adult'}
                        onClick={() => setAvatar('adult')}
                    />
                    <AvatarPillar
                        title="Детский"
                        value="kid"
                        letter="Д"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={avatar === 'kid'}
                        onClick={() => setAvatar('kid')}
                    />
                    <AvatarPillar
                        title="Семья"
                        value="family"
                        letter="С"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={avatar === 'family'}
                        onClick={() => setAvatar('family')}
                    />
                    <AvatarPillar
                        title="Гость"
                        value="guest"
                        letter="Г"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={avatar === 'guest'}
                        onClick={() => setAvatar('guest')}
                    />
                </div>
                <Input
                    floatingLabel
                    placeholder="Имя профиля"
                    value={name}
                    onChange={setName}
                    ariaLabel="Имя профиля"
                />
            </Section>

            <Sticky side="bottom">
                <Section spacingTop={2} spacingBottom={4} gap="Medium" background="Primary">
                    <SlidePoints count={3} activeIndex={2} label="Шаг 3 из 3" />
                    <Button style="primary" label="Начать смотреть" fullWidth size={56} onClick={() => {}} />
                </Section>
            </Sticky>
        </>
    );
}

export { OnboardingProfileScreen };
