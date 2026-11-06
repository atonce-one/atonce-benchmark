import React, { useState } from 'react';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';

function AccessibilitySettingsScreen() {
    const [highContrast, setHighContrast] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);
    const [largerText, setLargerText] = useState(false);
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="transparent" showBackButton />
            </Sticky>
            <Navbar
                size="large"
                style="trugu"
                titleSize="pageLarge"
                showTitle
                title="Accessibility"
                showBackButton={false}
                spacingBottom={4}
            />

            <CellGroup spacingBottom={6}>
                <Cell title="Subtitles" meta="On" actionType="shevron" hasDivider />
                <Cell title="Audio description" meta="Off" actionType="shevron" />
            </CellGroup>

            <CellGroup spacingBottom={8}>
                <Cell title="High contrast" actionType="switcher" checked={highContrast} onCheckedChange={setHighContrast} hasDivider />
                <Cell title="Reduced motion" actionType="switcher" checked={reducedMotion} onCheckedChange={setReducedMotion} hasDivider />
                <Cell title="Larger text" actionType="switcher" checked={largerText} onCheckedChange={setLargerText} />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={4} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}

export default AccessibilitySettingsScreen;
export { AccessibilitySettingsScreen };
