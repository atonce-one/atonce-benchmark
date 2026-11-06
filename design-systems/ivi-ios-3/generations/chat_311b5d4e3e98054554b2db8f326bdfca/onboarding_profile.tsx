import React, { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Input } from '@ds/components/Input';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Sticky } from '@ds/components/Sticky';
import { AvatarPillar } from '@ds/components/AvatarPillar';

type OnboardingProfileProps = {
    onBack?: () => void;
    onStart?: (profile: { name: string; avatarIndex: number }) => void;
};

function OnboardingProfileScreen({ onBack, onStart }: OnboardingProfileProps) {
    const [name, setName] = useState('');
    const [avatarIndex, setAvatarIndex] = useState(0);
    const canStart = name.trim().length > 0;

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="transparent"
                    size="large"
                    style="trugu"
                    titleSize="pageLarge"
                    showTitle
                    title="Ваш профиль"
                    showBackButton
                    onBackClick={onBack}
                />
            </Sticky>

            <Section gap="Small" spacingTop={2} spacingBottom={4}>
                <SlidePoints count={3} activeIndex={2} label="Шаг 3 из 3" />
                <Input
                    floatingLabel={false}
                    value={name}
                    onChange={setName}
                    placeholder="Имя"
                    ariaLabel="Имя"
                />
                <BlockHeader header="Аватар" size="group" arrowMode="none" />
                <div className="flex flex-row gap-4">
                    <AvatarPillar
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_ad16f3d4f5b0414c8f9f4f064e2ec631/content"
                        title="Бодо"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={avatarIndex === 0}
                        onClick={() => setAvatarIndex(0)}
                    />
                    <AvatarPillar
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_be9c285723a34ed2929a730f0db13d9c/content"
                        title="Корова"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={avatarIndex === 1}
                        onClick={() => setAvatarIndex(1)}
                    />
                    <AvatarPillar
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_7c30ce60e65548dcb36cf639cb25cd51/content"
                        title="Иви"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={avatarIndex === 2}
                        onClick={() => setAvatarIndex(2)}
                    />
                    <AvatarPillar
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_f272c6d412ba44199c3f31dc6fdd4819/content"
                        title="Бородо"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={avatarIndex === 3}
                        onClick={() => setAvatarIndex(3)}
                    />
                </div>
            </Section>

            <Sticky side="bottom">
                <Section spacingTop={2} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Начать смотреть"
                        disabled={!canStart}
                        onClick={() => onStart?.({ name: name.trim(), avatarIndex })}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export default OnboardingProfileScreen;
export { OnboardingProfileScreen };
