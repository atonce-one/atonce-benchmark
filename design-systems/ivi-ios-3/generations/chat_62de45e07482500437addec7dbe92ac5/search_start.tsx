import { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { SearchPanel } from '@ds/components/SearchPanel';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Search — start
 *
 * Screen 1 of the search flow: an empty search field, recent queries and trending searches.
 */
function SearchStartScreen() {
    const [query, setQuery] = useState('');
    const [recent, setRecent] = useState<string[]>(['Wednesday', 'Interstellar', 'Keanu Reeves', 'Korean dramas']);
    const backgroundImage = '/api/v0/assets/by-global-id/gid_asset_452cad7536a74919bdfbfa52036153d5/content';

    const removeRecent = (item: string) => setRecent((list) => list.filter((entry) => entry !== item));

    return <>
        <Sticky side="top" zIndex={20}>
            <StatusBar layout="compact" imageSrc={backgroundImage} />
        </Sticky>
        <SearchPanel
            value={query}
            onChange={setQuery}
            placeholder="Films, series, people"
            showIntro={false}
            items={[]}
            imageSrc={backgroundImage}
            imagePlacement="viewport"
        />
        {recent.length > 0 && (
            <CellGroup
                title="Recent"
                titlePlacement="inside"
                appearance="transparent"
                spacingTop={4}
                footer={<Button label="Clear" style="tertiarySubtle" size={32} onClick={() => setRecent([])} />}
            >
                {recent.map((item, index) => (
                    <Cell
                        key={item}
                        title={item}
                        size="medium"
                        style="transparent"
                        leftSideType="icon"
                        iconSize={20}
                        leftSide={<DefaultIcon name="clock" size={20} />}
                        hasDivider={index < recent.length - 1}
                        actionType="empty"
                        onAction={() => setQuery(item)}
                        trailingView={
                            <Button
                                style="tertiarySubtle"
                                size={32}
                                iconMode="onlyIcon"
                                icon={<SymbolIcon name="close" size={16} />}
                                ariaLabel={`Remove ${item}`}
                                onClick={() => removeRecent(item)}
                            />
                        }
                    />
                ))}
            </CellGroup>
        )}
        <CellGroup title="Trending" titlePlacement="inside" appearance="transparent" spacingTop={4}>
            <Cell title="The Last of Us" size="medium" style="transparent" leftSideType="icon" iconSize={20}
                leftSide={<DefaultIcon name="search" size={20} />} hasDivider onAction={() => setQuery('The Last of Us')} />
            <Cell title="Dune: Part Two" size="medium" style="transparent" leftSideType="icon" iconSize={20}
                leftSide={<DefaultIcon name="search" size={20} />} hasDivider onAction={() => setQuery('Dune: Part Two')} />
            <Cell title="Detective comedies" size="medium" style="transparent" leftSideType="icon" iconSize={20}
                leftSide={<DefaultIcon name="search" size={20} />} hasDivider onAction={() => setQuery('Detective comedies')} />
            <Cell title="Cartoons for kids" size="medium" style="transparent" leftSideType="icon" iconSize={20}
                leftSide={<DefaultIcon name="search" size={20} />} hasDivider onAction={() => setQuery('Cartoons for kids')} />
            <Cell title="Oscar winners" size="medium" style="transparent" leftSideType="icon" iconSize={20}
                leftSide={<DefaultIcon name="search" size={20} />} onAction={() => setQuery('Oscar winners')} />
        </CellGroup>
        <Sticky side="bottom" zIndex={10}>
            <TabBarApp activeIndex={1} hrefs={['./home', undefined, undefined, './my', './profile_new']} />
        </Sticky>
    </>;
}

export { SearchStartScreen };
