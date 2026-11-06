import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Player } from '@ds/components/Player';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateChannelSchedule } from './components/CandidateChannelSchedule';

export default function TvChannelSchedule() {
    const [playing, setPlaying] = useState(false);
    const [dayIndex, setDayIndex] = useState(1);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Первый HD"
                    onBackClick={() => {}}
                />
            </Sticky>
            <Player
                variant="default"
                posterSrc="/api/v0/assets/by-global-id/gid_asset_cd1375165e7e4c8ca62c5e98177bfadc/content"
                showBadge
                showProgress
                progress={42}
                playing={playing}
                onPlayingChange={setPlaying}
            />
            <CandidateChannelSchedule
                spacingTop={4}
                activeDayIndex={dayIndex}
                onDayChange={setDayIndex}
                days={[
                    {
                        label: 'Вчера',
                        programs: [
                            { time: '06:00', title: 'Доброе утро', meta: 'Утреннее шоу · 12+', status: 'past' },
                            { time: '09:00', title: 'Новости', meta: 'Новости · 16+', status: 'past' },
                            { time: '12:15', title: 'Время покажет', meta: 'Ток-шоу · 16+', status: 'past' },
                            { time: '15:00', title: 'Новости', meta: 'Новости · 16+', status: 'past' },
                            { time: '18:40', title: 'Чужие тайны', meta: 'Сериал · 16+', status: 'past' },
                            { time: '21:00', title: 'Время', meta: 'Новости · 16+', status: 'past' },
                            { time: '22:30', title: 'Москва слезам не верит', meta: 'Художественный фильм · 12+', status: 'past' },
                        ],
                    },
                    {
                        label: 'Сегодня',
                        programs: [
                            { time: '06:00', title: 'Доброе утро', meta: 'Утреннее шоу · 12+', status: 'past' },
                            { time: '09:00', title: 'Новости', meta: 'Новости · 16+', status: 'past' },
                            { time: '09:20', title: 'Жить здорово!', meta: 'Ток-шоу · 16+', status: 'past' },
                            { time: '12:15', title: 'Тени над Невой', meta: 'Сериал · 16+', status: 'live', progress: 42 },
                            { time: '15:00', title: 'Новости', meta: 'Новости · 16+', status: 'upcoming' },
                            { time: '16:00', title: 'Мужское / Женское', meta: 'Ток-шоу · 16+', status: 'upcoming' },
                            { time: '21:00', title: 'Время', meta: 'Новости · 16+', status: 'upcoming' },
                            { time: '21:45', title: 'Экипаж', meta: 'Художественный фильм · 12+', status: 'upcoming' },
                        ],
                    },
                    {
                        label: 'Завтра',
                        programs: [
                            { time: '06:00', title: 'Доброе утро', meta: 'Утреннее шоу · 12+', status: 'upcoming' },
                            { time: '09:00', title: 'Новости', meta: 'Новости · 16+', status: 'upcoming' },
                            { time: '10:00', title: 'Модный приговор', meta: 'Ток-шоу · 12+', status: 'upcoming' },
                            { time: '12:15', title: 'Тени над Невой', meta: 'Сериал · 16+', status: 'upcoming' },
                            { time: '18:00', title: 'Вечерние новости', meta: 'Новости · 16+', status: 'upcoming' },
                            { time: '20:00', title: 'Поле чудес', meta: 'Телеигра · 16+', status: 'upcoming' },
                            { time: '22:00', title: 'Легенда №17', meta: 'Художественный фильм · 6+', status: 'upcoming' },
                        ],
                    },
                    {
                        label: 'Пт, 14',
                        programs: [
                            { time: '06:00', title: 'Доброе утро', meta: 'Утреннее шоу · 12+', status: 'upcoming' },
                            { time: '09:00', title: 'Новости', meta: 'Новости · 16+', status: 'upcoming' },
                            { time: '12:15', title: 'Время покажет', meta: 'Ток-шоу · 16+', status: 'upcoming' },
                            { time: '16:00', title: 'Мужское / Женское', meta: 'Ток-шоу · 16+', status: 'upcoming' },
                            { time: '19:00', title: 'Голос', meta: 'Музыкальное шоу · 12+', status: 'upcoming' },
                            { time: '23:00', title: 'Вечерний Ургант', meta: 'Развлекательное шоу · 16+', status: 'upcoming' },
                        ],
                    },
                    {
                        label: 'Сб, 15',
                        programs: [
                            { time: '07:00', title: 'Играй, гармонь любимая!', meta: 'Музыкальная программа · 6+', status: 'upcoming' },
                            { time: '09:00', title: 'Умницы и умники', meta: 'Телеигра · 6+', status: 'upcoming' },
                            { time: '12:00', title: 'Новости', meta: 'Новости · 16+', status: 'upcoming' },
                            { time: '14:30', title: 'Кто хочет стать миллионером?', meta: 'Телеигра · 12+', status: 'upcoming' },
                            { time: '18:00', title: 'Тени над Невой', meta: 'Сериал · 16+', status: 'upcoming' },
                            { time: '21:00', title: 'Время', meta: 'Новости · 16+', status: 'upcoming' },
                            { time: '21:40', title: 'Белое солнце пустыни', meta: 'Художественный фильм · 12+', status: 'upcoming' },
                        ],
                    },
                ]}
            />
            <Sticky side="bottom">
                <TabBarApp activeIndex={2} />
            </Sticky>
        </>
    );
}

export { TvChannelSchedule };
