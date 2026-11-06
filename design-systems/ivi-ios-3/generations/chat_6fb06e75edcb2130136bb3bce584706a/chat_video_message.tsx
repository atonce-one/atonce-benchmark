import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { Player } from '@ds/components/Player';
import { Button } from '@ds/components/Button';
import { PlayerIcon } from '@ds/components/PlayerIcon';

/**
 * ## Page: Chat video message
 * Фрагмент ленты чата: видеосообщение с встроенным плеером и текстовое сообщение с упоминанием.
 */
function ChatVideoMessageScreen() {
  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showBackButton showTitle title="Чат" onBackClick={() => window.history.back()} />
      </Sticky>

      <Section gap="Small" spacingTop={4} spacingBottom={6}>
        <Cell
          size="medium"
          style="transparent"
          title="Andrey Tarasov"
          leftSideType="avatar"
          leftSide={
            <Avatar
              imageSrc="/api/v0/assets/by-global-id/gid_asset_12848952a50b4b44b8dc8436b3ed2b5c/content"
              alt="Andrey Tarasov"
            />
          }
          actionType="empty"
        />
        <Player
          videoSrc=""
          posterSrc="/api/v0/assets/by-global-id/gid_asset_792f37a860d14da3aa7081bc86568bf7/content"
          progress={20}
          showBadge={false}
          showBackButton={false}
          autoPlay={false}
          volume="off"
        >
          <div className="absolute inset-0 z-2 flex items-center justify-center">
            <Button
              style="playerBlur"
              size={48}
              iconMode="onlyIcon"
              paddingX="empty"
              assetSize="medium"
              ariaLabel="Воспроизвести"
              icon={<PlayerIcon name="play" size={20} />}
            />
          </div>
          <div className="absolute bottom-3 left-3 z-2">
            <Button style="playerBlur" size={24} rounding="pill" paddingX="narrow" label="00:01 / 00:05" />
          </div>
        </Player>
      </Section>

      <Section gap="Small" spacingBottom={6}>
        <Cell
          size="medium"
          style="transparent"
          title="Sulliwan"
          leftSideType="avatar"
          leftSide={<Avatar letter="S" alt="Sulliwan" />}
          actionType="empty"
        />
        <p className="text-body-relaxed font-regular text-text-base-primary">
          <span className="font-medium text-text-brand-primary">@once</span> сделай саммари чата за&nbsp;1&nbsp;день
        </p>
      </Section>
    </>
  );
}

export { ChatVideoMessageScreen };
