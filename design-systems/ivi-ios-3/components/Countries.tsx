import { useState } from 'react';
import { useButtonInteraction } from './internal/use-button-interaction';
import type { ComponentVariants, PropMeta, Text } from './types';

type CountryCode =
    | 'can'
    | 'deu'
    | 'esp'
    | 'fra'
    | 'gbr'
    | 'ita'
    | 'kaz'
    | 'rus'
    | 'turk'
    | 'ukr'
    | 'usa'
    | 'usr'
    | 'uzb'
    | 'aze'
    | 'arm'
    | 'bel'
    | 'geo'
    | 'kyr'
    | 'mol'
    | 'taj'
    | 'tur';

type CountriesProps = {
    country: CountryCode;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};

const COUNTRY_NAMES: Record<CountryCode, string> = {
    can: 'Канада',
    deu: 'Германия',
    esp: 'Испания',
    fra: 'Франция',
    gbr: 'Великобритания',
    ita: 'Италия',
    kaz: 'Казахстан',
    rus: 'Россия',
    turk: 'Туркменистан',
    ukr: 'Украина',
    usa: 'США',
    usr: 'СССР',
    uzb: 'Узбекистан',
    aze: 'Азербайджан',
    arm: 'Армения',
    bel: 'Беларусь',
    geo: 'Грузия',
    kyr: 'Кыргызстан',
    mol: 'Молдова',
    taj: 'Таджикистан',
    tur: 'Турция',
};

const FLAG_ASSETS: Record<CountryCode, string> = {
    ukr: '/asset-manager/ivi/ios/files/flags/flag_ukr.svg',
    ita: '/asset-manager/ivi/ios/files/flags/flag_ita.svg',
    kyr: '/asset-manager/ivi/ios/files/flags/flag_kyr.svg',
    rus: '/asset-manager/ivi/ios/files/flags/flag_rus.svg',
    mol: '/asset-manager/ivi/ios/files/flags/flag_mol.svg',
    usa: '/asset-manager/ivi/ios/files/flags/flag_usa.svg',
    tur: '/asset-manager/ivi/ios/files/flags/flag_tur.svg',
    aze: '/asset-manager/ivi/ios/files/flags/flag_aze.svg',
    usr: '/asset-manager/ivi/ios/files/flags/flag_usr.svg',
    gbr: '/asset-manager/ivi/ios/files/flags/flag_gbr.svg',
    deu: '/asset-manager/ivi/ios/files/flags/flag_deu.svg',
    can: '/asset-manager/ivi/ios/files/flags/flag_can.svg',
    arm: '/asset-manager/ivi/ios/files/flags/flag_arm.svg',
    geo: '/asset-manager/ivi/ios/files/flags/flag_geo.svg',
    esp: '/asset-manager/ivi/ios/files/flags/flag_esp.svg',
    uzb: '/asset-manager/ivi/ios/files/flags/flag_uzb.svg',
    turk: '/asset-manager/ivi/ios/files/flags/flag_turk.svg',
    fra: '/asset-manager/ivi/ios/files/flags/flag_fra.svg',
    kaz: '/asset-manager/ivi/ios/files/flags/flag_kaz.svg',
    bel: '/asset-manager/ivi/ios/files/flags/flag_bel.svg',
    taj: '/asset-manager/ivi/ios/files/flags/flag_taj.svg',
};

const PREVIEW_CODES: CountryCode[] = ['rus', 'usa', 'fra', 'gbr', 'ita', 'deu', 'esp', 'kaz'];

/**
 * Part, not a section. One square country-flag tile; not a text filter row.
 * Sits in a country grid inside filters. Do not confuse it with the countries row in DropdownFilters.
 * Any country code is this block. Copy:
 * - Russia — <Countries country="rus" />.
 * - Disabled — <Countries country="ita" enabled={false} />.
 * @labels ivi, component
 */
const Countries = ({ country, onClick, ariaLabel, enabled = true }: CountriesProps) => {
    const interaction = useButtonInteraction({
        onClick,
        disabled: !enabled,
        ariaLabel: ariaLabel ?? COUNTRY_NAMES[country],
    });
    const hoverable = Boolean(onClick) && enabled;

    return (
        <div
            {...interaction}
            className={[
                'flex size-countries-tile shrink-0 items-center justify-center rounded-lg bg-surface-base-plate transition-colors duration-200 motion-reduce:transition-none',
                hoverable ? 'hover:bg-surface-base-elevated' : '',
                interaction.className ?? '',
            ].join(' ')}
        >
            <img src={FLAG_ASSETS[country]} alt={COUNTRY_NAMES[country]} className="block size-10 overflow-hidden rounded-sm object-contain" />
        </div>
    );
};

export const countriesMeta = {
    onClick: { hidden: true },
    ariaLabel: { hidden: true },
} satisfies PropMeta<CountriesProps>;

export const countriesVariants = [
    { name: 'Russia', element: <Countries country="rus" /> },
    { name: 'USA', element: <Countries country="usa" /> },
    { name: 'Clickable', element: <Countries country="fra" onClick={() => undefined} /> },
    { name: 'Disabled', element: <Countries country="ita" enabled={false} onClick={() => undefined} /> },
] satisfies ComponentVariants;

const Preview = () => {
    const [message, setMessage] = useState('Выберите карточку мышью или клавиатурой');
    return (
        <div className="flex flex-col gap-6 bg-surface-base-page p-6">
            <div className="flex flex-col gap-3">
                <span className="font-sans text-callout leading-preview-label font-medium text-text-base-tertiary">Country flags</span>
                <div className="flex flex-wrap items-center gap-3">
                    {PREVIEW_CODES.map((code) => (
                        <Countries key={code} country={code} />
                    ))}
                </div>
            </div>
            <div className="flex flex-col gap-3">
                <span className="font-sans text-callout leading-normal text-text-base-tertiary">Interaction · active / disabled</span>
                <div className="flex flex-wrap gap-4">
                    <Countries country="rus" onClick={() => setMessage('Карточка выбрана')} />
                    <Countries country="rus" enabled={false} onClick={() => setMessage('Недоступное действие')} />
                </div>
                <span role="status" className="font-sans text-caption text-text-base-secondary">
                    {message}
                </span>
            </div>
        </div>
    );
};

export { Countries };
export { Preview as CountriesPreview };
