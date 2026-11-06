import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateAgeRatingPicker } from './components/CandidateAgeRatingPicker';

type KidsAgeRating = '0+' | '6+' | '12+';

const REFERENCE_YEAR = 2025;
const DEFAULT_YEAR = 2020;

const ratingForYear = (birthYear: number): KidsAgeRating => {
    const age = Math.max(0, REFERENCE_YEAR - birthYear);
    return age >= 12 ? '12+' : age >= 6 ? '6+' : '0+';
};

/**
 * ## Page: Kids profile — Age and rating (step 3 of 5)
 *
 * The birth year sets the allowed age rating. A stricter rating may be chosen.
 * Continue saves the rating and opens kids_profile_parental_controls.
 */
function KidsProfileAge() {
    const [year, setYear] = useState<number>(DEFAULT_YEAR);
    const [rating, setRating] = useState<KidsAgeRating>(ratingForYear(DEFAULT_YEAR));

    const handleYearChange = (value: number) => {
        setYear(value);
        setRating(ratingForYear(value));
    };

    const handleContinue = () => {
        if (typeof window !== 'undefined') {
            window.sessionStorage.setItem('kidsProfileBirthYear', String(year));
            window.sessionStorage.setItem('kidsProfileRating', rating);
            window.location.href = './kids_profile_parental_controls';
        }
    };

    const handleBack = () => {
        if (typeof window !== 'undefined') {
            window.history.back();
        }
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    onBackClick={handleBack}
                    showTitle
                    title="Age and rating"
                    titleSize="page"
                />
            </Sticky>
            <CandidateAgeRatingPicker
                spacingTop={4}
                yearHeader="Year of birth"
                years={[2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011, 2010]}
                year={year}
                onYearChange={handleYearChange}
                ratingHeader="What they can watch"
                rating={rating}
                onRatingChange={setRating}
                referenceYear={REFERENCE_YEAR}
            />
            <Sticky side="bottom">
                <Section spacingTop={4} spacingBottom={8} background="Primary">
                    <Button label="Continue" style="primary" size={56} fullWidth onClick={handleContinue} />
                </Section>
            </Sticky>
        </>
    );
}

export default KidsProfileAge;
export { KidsProfileAge };
