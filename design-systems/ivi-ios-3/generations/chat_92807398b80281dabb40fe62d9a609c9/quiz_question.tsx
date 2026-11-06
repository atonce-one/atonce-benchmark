import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CandidateQuizQuestion } from './components/CandidateQuizQuestion';

/**
 * ## Page: Quiz question
 *
 * Daily movie quiz, question 3 of 5: guess the film from a blurred frame before the timer runs out.
 */
function QuizQuestionScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    size="small"
                    showCloseButton
                    closeButtonPosition="left"
                    onCloseClick={() => { window.location.hash = 'quiz_home'; }}
                    showTitle
                    title="Question 3 of 5"
                />
            </Sticky>
            <CandidateQuizQuestion
                spacingTop={4}
                imageSrc="/api/v0/assets/by-global-id/gid_asset_e6625e9b731d46ef8777611e32ae2c3a/content"
                alt="Desert-planet still from Dune"
                questionLabel="Daily movie quiz"
                title="Which film is this frame from?"
                options={[
                    { title: 'Blade Runner 2049' },
                    { title: 'Dune' },
                    { title: 'Interstellar' },
                    { title: 'Arrival' },
                ]}
                correctIndex={1}
                duration={15}
                startAt={12}
                timerFormat="clock"
                correctText="Correct! +100 points"
                wrongText="Not quite — it's Dune"
                timeUpText="Time's up"
                nextLabel="Next"
                onNext={() => {
                    window.location.hash = 'quiz_feedback';
                }}
            />
        </>
    );
}

export { QuizQuestionScreen };
