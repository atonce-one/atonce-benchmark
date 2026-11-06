import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Sheet } from '@ds/components/Sheet';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import { CandidateReminderOptions } from './components/CandidateReminderOptions';

type ReminderChoice = 'tonight' | 'weekend' | 'freeTime' | 'custom';

type ReminderSelection = {
    option: ReminderChoice;
    day?: string;
    time?: string;
};

type ReminderSetupSheetProps = {
    onSetReminder?: (selection: ReminderSelection) => void;
};

/**
 * ## Page: Set a reminder
 *
 * Screen 2 of the Watch later flow. Status bar only, then a bottom sheet with the heading
 * "Remind me" and the saved film (Dune: Part Two), four single-choice reminder options and one Set reminder button.
 * "When I have 2 free hours" starts selected, leading to the smart suggestion on screen 3.
 * The preview performs no scheduling: the button hands the choice to the host callback.
 */
export default function ReminderSetupSheet({ onSetReminder }: ReminderSetupSheetProps) {
    const [option, setOption] = useState<ReminderChoice>('freeTime');
    const [customDay, setCustomDay] = useState<string>('Today');
    const [customTime, setCustomTime] = useState<string>('');

    const isCustom = option === 'custom';
    const canConfirm = !isCustom || customTime !== '';

    const handleConfirm = () => {
        if (!canConfirm) return;
        onSetReminder?.(isCustom ? { option, day: customDay, time: customTime } : { option });
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} />
            </Sticky>

            <Sheet>
                <Section sidePadding="Default">
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1 font-sans">
                            <span className="text-body font-medium text-text-base-primary">Remind me</span>
                            <span className="truncate text-callout text-text-base-secondary">Dune: Part Two</span>
                        </div>
                        <div>
                            <CandidateReminderOptions
                                value={option}
                                onChange={setOption}
                                options={[
                                    { id: 'tonight', title: 'Tonight', hint: '21:00' },
                                    { id: 'weekend', title: 'This weekend', hint: 'Sat, 19:00' },
                                    { id: 'freeTime', title: 'When I have 2 free hours', hint: "We'll pick a free evening" },
                                    { id: 'custom', title: 'Custom time' },
                                ]}
                                days={['Today', 'Tomorrow', 'Sat', 'Sun']}
                                times={['19:00', '20:00', '21:00', '22:00']}
                                customDay={customDay}
                                customTime={customTime}
                                onCustomDayChange={setCustomDay}
                                onCustomTimeChange={setCustomTime}
                                dayLabel="Day"
                                timeLabel="Time"
                                spacingBottom={4}
                            />
                            <Button
                                style="primary"
                                size={48}
                                fullWidth
                                label="Set reminder"
                                disabled={!canConfirm}
                                onClick={handleConfirm}
                            />
                        </div>
                    </div>
                </Section>
            </Sheet>
        </>
    );
}

export { ReminderSetupSheet };
