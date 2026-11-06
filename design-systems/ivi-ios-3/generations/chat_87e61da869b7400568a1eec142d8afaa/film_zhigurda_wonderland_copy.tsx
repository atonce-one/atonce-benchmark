import React, { useState } from 'react';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { SlimPosterBlock } from '@ds/components/SlimPosterBlock';

const CAROUSEL = 'flex w-full items-start gap-2 overflow-x-auto *:shrink-0 *:snap-start *:first:ml-4 *:last:mr-4';

function FilmZhigurdaWonderland() {
    const [isFavorite, setIsFavorite] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState<number | null>(0);
    const [booked, setBooked] = useState<number | null>(null);

    const slots = [
        { day: 'Сб, 14\u00a0июня', date: '14\u00a0июня', time: '12:00', place: 'Патриаршие пруды', price: '4\u00a0900\u00a0₽', left: 'осталось 3\u00a0места', full: false },
        { day: 'Вс, 15\u00a0июня', date: '15\u00a0июня', time: '18:00', place: 'Парк Горького', price: '4\u00a0900\u00a0₽', left: 'осталось 5\u00a0мест', full: false },
        { day: 'Сб, 21\u00a0июня', date: '21\u00a0июня', time: '15:00', place: 'ВДНХ', price: '5\u00a0500\u00a0₽', left: 'осталось 1\u00a0место', full: false },
        { day: 'Вс, 22\u00a0июня', date: '22\u00a0июня', time: '11:00', place: 'Нескучный сад', price: '', left: 'мест нет', full: true },
    ];

    const bookedSlot = booked !== null ? slots[booked] : null;

    return (
        <>
            <PlayerAndActions
                pinned={false}
                autoPlay={false}
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_fe49c960dd7c413f9e493266dc3a5690/content"
                statusBarLayout="compact"
                showBackButton
                actions={['favorite', 'download', 'share']}
                isFavorite={isFavorite}
                onFavoriteClick={() => setIsFavorite((v) => !v)}
                playing={playing}
                onPlayingChange={setPlaying}
            />
            <SeriesMetadataAndCta
                layout="detail"
                overline=""
                title="Джигурда в стране чудес"
                rating="7,8"
                meta={['2025', '16+', '1\u00a0ч\u00a042\u00a0мин', 'Россия']}
                genres={['Комедия', 'Фэнтези']}
                description={'Никита Джигурда проваливается\u00a0в кроличью нору и попадает\u00a0в страну чудес, где ему придётся перепеть Чеширского кота и победить Червонную королеву.'}
                ctaTitle="Смотреть"
                ctaSubtitle=""
                onPlay={() => setPlaying(true)}
            />
            <Section spacingTop={8} spacingBottom={0}>
                <BlockHeader
                    header="Прогулки с Джигурдой"
                    subheader="Личная прогулка по Москве с Никитой Джигурдой: песни, истории и фото на память"
                    size="section"
                    composition="chep"
                />
            </Section>
            <CellGroup
                spacingTop={4}
                spacingBottom={bookedSlot ? 0 : 8}
                footer={
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Забронировать"
                        disabled={selectedSlot === null}
                        onClick={() => setBooked(selectedSlot)}
                    />
                }
            >
                {slots.map((slot, index) => (
                    <Cell
                        key={slot.day}
                        size="regular"
                        style="primary"
                        title={`${slot.day} · ${slot.time}`}
                        subtitle={`${slot.place} · ${slot.left}`}
                        meta={slot.price}
                        state={slot.full ? 'disabled' : 'idle'}
                        actionType="switcher"
                        checked={selectedSlot === index}
                        onCheckedChange={(checked) => {
                            if (slot.full) return;
                            setSelectedSlot(checked ? index : null);
                            setBooked(null);
                        }}
                        hasDivider={index < slots.length - 1}
                    />
                ))}
            </CellGroup>
            {bookedSlot && (
                <CellGroup spacingTop={4} spacingBottom={8}>
                    <Cell
                        size="regular"
                        style="primary"
                        title={`Вы записаны на прогулку ${bookedSlot.date} в\u00a0${bookedSlot.time}`}
                        subtitle={`Встречаемся: ${bookedSlot.place}`}
                        actionType="empty"
                    />
                </CellGroup>
            )}
            <Section spacingTop={0} spacingBottom={8} gap="Small">
                <BlockHeader header="Фильмы с Никитой Джигурдой" size="elsys" composition="tebhat" arrowMode="outsideTitle" fullWidth onClick={() => undefined} />
                <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                    <div className={CAROUSEL}>
                        <SlimPosterBlock type="poster" posterImage="/api/v0/assets/by-global-id/gid_asset_13bd20bbeb764cf3854e8f88da9abfb2/content" title="Ширли-мырли" subtitle="Рейтинг 7,6" />
                        <SlimPosterBlock type="poster" posterImage="/api/v0/assets/by-global-id/gid_asset_0d1343f4eda64a5887649dc5df5faff2/content" title="Два капитана" subtitle="Рейтинг 7,9" />
                        <SlimPosterBlock type="poster" posterImage="/api/v0/assets/by-global-id/gid_asset_02b043e761e64341a0554d958fb6959f/content" title="Сама виновата" subtitle="Рейтинг 7,1" />
                        <SlimPosterBlock type="poster" posterImage="/api/v0/assets/by-global-id/gid_asset_12defe962c46477fb62161e0d14c269a/content" title="Лысый нянька" subtitle="Рейтинг 7,3" />
                        <SlimPosterBlock type="poster" posterImage="/api/v0/assets/by-global-id/gid_asset_49e74f5056534c37a4b507632c2cbb27/content" title="Ирония судьбы" subtitle="Рейтинг 8,2" />
                    </div>
                </Section>
            </Section>
            <Section spacingTop={0} spacingBottom={8} gap="Small">
                <BlockHeader header="Джигурда поёт: музыкальные фильмы" size="elsys" composition="tebhat" arrowMode="outsideTitle" fullWidth onClick={() => undefined} />
                <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                    <div className={CAROUSEL}>
                        <SlimPosterBlock type="poster" posterImage="/api/v0/assets/by-global-id/gid_asset_d94a4040cf9846e397c7e4ecf9ff1a20/content" title="Легенда о пианисте" subtitle="Рейтинг 8,4" />
                        <SlimPosterBlock type="poster" posterImage="/api/v0/assets/by-global-id/gid_asset_fa4bf8260c4b4ea2b0b5bb34ccb4474f/content" title="Пианист" subtitle="Рейтинг 8,5" />
                        <SlimPosterBlock type="poster" posterImage="/api/v0/assets/by-global-id/gid_asset_f6a06c08f2444efaa8614aee6816ca46/content" title="Непохищенная невеста" subtitle="Рейтинг 7,8" />
                        <SlimPosterBlock type="poster" posterImage="/api/v0/assets/by-global-id/gid_asset_e11313021e8b45b1b208387aa6324009/content" title="Маша и Медведь: Песенки" subtitle="Рейтинг 8,0" />
                    </div>
                </Section>
            </Section>
            <Section spacingTop={0} spacingBottom={10} gap="Small">
                <BlockHeader header="Похожие сказки и фэнтези" size="elsys" composition="tebhat" arrowMode="outsideTitle" fullWidth onClick={() => undefined} />
                <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                    <div className={CAROUSEL}>
                        <SlimPosterBlock type="poster" posterImage="/api/v0/assets/by-global-id/gid_asset_469f8de3507e4b5190052b4aca10668e/content" title="Изумрудный город" subtitle="Рейтинг 7,2" />
                        <SlimPosterBlock type="poster" posterImage="/api/v0/assets/by-global-id/gid_asset_0b0d71f8cae84cbcba1abb36737877cc/content" title="Домовёнок" subtitle="Рейтинг 7,4" />
                        <SlimPosterBlock type="poster" posterImage="/api/v0/assets/by-global-id/gid_asset_401fce67b0404cdfad69e98bd9c32736/content" title="Ходячий замок" subtitle="Рейтинг 8,6" />
                        <SlimPosterBlock type="poster" posterImage="/api/v0/assets/by-global-id/gid_asset_0bb664fa7b8f4c56899bcbfb84ee9314/content" title="Унесённые призраками" subtitle="Рейтинг 8,8" />
                        <SlimPosterBlock type="poster" posterImage="/api/v0/assets/by-global-id/gid_asset_76084a5936cd436aaf43db96c2210a65/content" title="Властелин колец" subtitle="Рейтинг 8,7" />
                    </div>
                </Section>
            </Section>
            <Sticky side="bottom">
                <TabBarApp activeIndex={1} />
            </Sticky>
        </>
    );
}

export { FilmZhigurdaWonderland };
