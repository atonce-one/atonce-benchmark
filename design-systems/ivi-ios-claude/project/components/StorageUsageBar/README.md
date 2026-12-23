Part, not a section. A storage meter split into other files, ivi downloads and free space; not the downloads list.
An optional legend can sit with the meter, above the downloads list. Do not replace DownloadsList with it.
Copy one of these:
- Regular usage — <StorageUsageBar />.
- Almost full — <StorageUsageBar segments={[ {label: 'Занято', value: 75, tone: 'occupied'}, {label: 'Занято Иви', value: 23, tone: 'ivi'}, {label: 'Свободно', value: 2, tone: 'free'}, ]} /> (tone occupied or ivi or free).
- Without ivi downloads — <StorageUsageBar segments={[ {label: 'Занято', value: 75, tone: 'occupied'}, {label: 'Свободно', value: 25, tone: 'free'}, ]} /> (tone occupied or free).
- Without legend — <StorageUsageBar showLegend={false} />.

## Use

`window.Ivi.StorageUsageBar`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Regular usage
<StorageUsageBar />

// Almost full
(
            <StorageUsageBar
                segments={[
                    { label: 'Занято', value: 75, tone: 'occupied' },
                    { label: 'Занято Иви', value: 23, tone: 'ivi' },
                    { label: 'Свободно', value: 2, tone: 'free' },
                ]}
            />
        )

// Without ivi downloads
(
            <StorageUsageBar
                segments={[
                    { label: 'Занято', value: 75, tone: 'occupied' },
                    { label: 'Свободно', value: 25, tone: 'free' },
                ]}
            />
        )

// No data
(
            <StorageUsageBar
                segments={[
                    { label: 'Занято', value: 0, tone: 'occupied' },
                    { label: 'Занято Иви', value: 0, tone: 'ivi' },
                    { label: 'Свободно', value: 0, tone: 'free' },
                ]}
            />
        )

// Without legend
<StorageUsageBar showLegend={false} />
```

## Props

```ts
type StorageTone = 'occupied' | 'ivi' | 'free';

type StorageSegment = {
    label: Text;
    value: number;
    tone?: StorageTone;
};

type StorageUsageBarProps = {
    segments?: StorageSegment[];
    occupied?: number;
    ivi?: number;
    free?: number;
    showLegend?: boolean;
    occupiedLabel?: Text;
    iviLabel?: Text;
    freeLabel?: Text;
    className?: Text;
};
```
