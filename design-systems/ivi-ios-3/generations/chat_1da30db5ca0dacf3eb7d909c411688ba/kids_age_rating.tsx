import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CandidateAgeRatingPicker } from './components/CandidateAgeRatingPicker';

type AgeRatingValue = '0+' | '6+' | '12+';

const OPTIONS = [
  {
    age: '0+' as const,
    label: 'Up to 5 years',
    description: 'Gentle cartoons and songs',
    examples: [
      { imageSrc: '/api/v0/assets/by-global-id/gid_asset_05be2b08396042f2b35f5f061681d1bf/content', alt: 'Malyshariki: Smart Songs' },
      { imageSrc: '/api/v0/assets/by-global-id/gid_asset_2832b9c941f94fac8edeff2cddafb66f/content', alt: 'Masha and the Bear: Songs for Little Ones' },
      { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5f0f228b814f461cb38a3b636711c46f/content', alt: 'Blue Tractor' },
    ],
  },
  {
    age: '6+' as const,
    label: '6–11 years',
    description: 'Adventures and family films',
    examples: [
      { imageSrc: '/api/v0/assets/by-global-id/gid_asset_82a543477852488ba693e591dc657ca3/content', alt: 'Fairy Patrol' },
      { imageSrc: '/api/v0/assets/by-global-id/gid_asset_4a1e6f565f8c45d3bbdcd92605feeacc/content', alt: 'The Adventures of Little Hakki' },
      { imageSrc: '/api/v0/assets/by-global-id/gid_asset_f510f974d2e04ec8baff8266d33fda3a/content', alt: 'Great Beasts of the Forbidden City' },
    ],
  },
  {
    age: '12+' as const,
    label: '12+ years',
    description: 'Teen series and action fantasy',
    examples: [
      { imageSrc: '/api/v0/assets/by-global-id/gid_asset_76084a5936cd436aaf43db96c2210a65/content', alt: 'The Lord of the Rings: The Fellowship of the Ring' },
      { imageSrc: '/api/v0/assets/by-global-id/gid_asset_463b552d87e548c982c484c870022faa/content', alt: 'The Lord of the Rings: The Two Towers' },
      { imageSrc: '/api/v0/assets/by-global-id/gid_asset_0b0d71f8cae84cbcba1abb36737877cc/content', alt: 'Domovenok' },
    ],
  },
];

function KidsAgeRating() {
  const [age, setAge] = useState<AgeRatingValue>('6+');

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton showTitle title="Kids profile"
        onBackClick={() => window.location.assign('./kids_name_avatar')} />
    </Sticky>

    <Navbar size="large" style="trugu" titleSize="pageLarge" title="Age rating"
      showTitle showBackButton={false} spacingTop={0} spacingBottom={4} />

    <CandidateAgeRatingPicker options={OPTIONS} value={age} onChange={setAge}
      ariaLabel="Age rating" spacingTop={0} spacingBottom={6} />

    <Section spacingTop={0} spacingBottom={8}>
      <Button style="primary" size={48} fullWidth label="Continue"
        onClick={() => window.location.assign('./kids_parental_controls')} />
    </Section>
  </>;
}

export default KidsAgeRating;
export { KidsAgeRating };
