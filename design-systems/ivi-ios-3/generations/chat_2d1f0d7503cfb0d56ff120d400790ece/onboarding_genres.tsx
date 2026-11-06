import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { GenresFilter } from '@ds/components/GenresFilter';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding — favourite genres
 * Step 2 of 3: the viewer picks genres so ivi can tailor recommendations.
 */
function OnboardingGenresScreen() {
  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          onBackClick={() => window.history.back()}
          showExtraButton
          extraButtonText="Пропустить"
        />
      </Sticky>

      <Section spacingTop={2} spacingBottom={6}>
        <BlockHeader
          header="Что вы любите смотреть?"
          subheader="Выберите жанры — так рекомендации будут точнее"
          size="pageLarge"
          composition="chep"
        />
      </Section>

      <GenresFilter
        header="Фильмы и сериалы"
        spacingBottom={6}
        genres={[
          { title: 'Комедии', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_comedy_32.svg' },
          { title: 'Драмы', iconSrc: '/api/v0/assets/by-global-id/gid_asset_58add5b394804c9e973f69f4f1871364/content' },
          { title: 'Криминал', iconSrc: '/api/v0/assets/by-global-id/gid_asset_04317d6eed894babb921e32fddbf0669/content' },
          { title: 'Фантастика', iconSrc: '/api/v0/assets/by-global-id/gid_asset_5ee100b711f14daf98a89ada460defa5/content' },
          { title: 'Детективы', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_detective_32.svg' },
          { title: 'Мелодрамы', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_melodrama_32.svg' },
        ]}
      />

      <GenresFilter
        header="Для всей семьи"
        spacingBottom={6}
        genres={[
          { title: 'Мультфильмы', iconSrc: '/api/v0/assets/by-global-id/gid_asset_0d4c590d64624c738d1043b0def8a426/content' },
          { title: 'Приключения', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_adventure_32.svg' },
          { title: 'Исторические', iconSrc: '/api/v0/assets/by-global-id/gid_asset_2eea3a217bb54e0ca6477e3978909f64/content' },
          { title: 'Советское кино', iconSrc: '/api/v0/assets/by-global-id/gid_asset_68770e34acdb4af3960a035462266f20/content' },
        ]}
      />

      <GenresFilter
        header="Особенное"
        spacingBottom={6}
        genres={[
          { title: 'Дорамы', iconSrc: '/api/v0/assets/by-global-id/gid_asset_50e787dad45a4c5283d1addb577c1885/content' },
          { title: 'Спорт', iconSrc: '/api/v0/assets/by-global-id/gid_asset_c8b4bce157e74484a299a593e338557a/content' },
          { title: 'Вестерны', iconSrc: '/api/v0/assets/by-global-id/gid_asset_f6480804cbdf49a1bf67bce8e217fc99/content' },
          { title: 'Классика', iconSrc: '/api/v0/assets/by-global-id/gid_asset_f00858ded8ec4e2f9cf54edfb0c3ec3e/content' },
        ]}
      />

      <Sticky side="bottom">
        <Section background="Primary" spacingTop={3} spacingBottom={6} gap="Medium">
          <SlidePoints count={3} activeIndex={1} label="Шаг 2 из 3" />
          <Button
            style="primary"
            fullWidth
            label="Продолжить"
            secondaryText="Можно выбрать несколько жанров"
          />
        </Section>
      </Sticky>
    </>
  );
}

export { OnboardingGenresScreen };
