import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CandidateOnboardingStep } from './components/CandidateOnboardingStep';
import { CandidateProfileSetup } from './components/CandidateProfileSetup';

const AVATARS = [
    { value: 'lion', title: 'Львёнок', imageSrc: '/api/v0/assets/by-global-id/gid_asset_25b54f882f4a4d3896e06ead2d8e787f/content' },
    { value: 'kesha', title: 'Кеша', imageSrc: '/api/v0/assets/by-global-id/gid_asset_b213449c95254f408d228f7971c7a351/content' },
    { value: 'malyshariki', title: 'Малышарики', imageSrc: '/api/v0/assets/by-global-id/gid_asset_2c2e0bd112a9406cac701f5c8710127f/content' },
    { value: 'prostokvashino', title: 'Простоквашино', imageSrc: '/api/v0/assets/by-global-id/gid_asset_314bb3c8eaa2400fa5857fbffe4b8878/content' },
    { value: 'bodo', title: 'Бодо', imageSrc: '/api/v0/assets/by-global-id/gid_asset_dc5c0bd4658d4243b1c39ff545565ce1/content' },
];

const OnboardingProfile = () => {
    const [avatar, setAvatar] = useState<string>('lion');
    const [name, setName] = useState<string>('');
    const [touched, setTouched] = useState<boolean>(false);

    const isEmpty = name.trim().length === 0;
    const nameError = touched && isEmpty ? 'Введите имя' : undefined;

    const handleNameChange = (value: string) => {
        if (value.length > 0) setTouched(true);
        setName(value);
    };

    const goBack = () => {
        window.location.href = './onboarding_interests';
    };

    const finish = () => {
        if (isEmpty) setTouched(true);
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    surface="transparent"
                    showStatusBar
                    showBackButton
                    onBackClick={goBack}
                    showTitle={false}
                />
            </Sticky>
            <CandidateOnboardingStep
                title="Как вас зовут?"
                description="Выберите аватар и имя профиля"
                stepsCount={3}
                activeStep={2}
                primaryLabel="Начать смотреть"
                onPrimaryClick={finish}
                primaryDisabled={isEmpty}
            >
                <CandidateProfileSetup
                    avatars={AVATARS}
                    selectedAvatar={avatar}
                    onAvatarChange={setAvatar}
                    avatarsAriaLabel="Аватар профиля"
                    name={name}
                    onNameChange={handleNameChange}
                    nameLabel="Имя профиля"
                    nameError={nameError}
                    sidePadding="None"
                    spacingBottom={0}
                />
            </CandidateOnboardingStep>
        </>
    );
};

export default OnboardingProfile;
export { OnboardingProfile };
