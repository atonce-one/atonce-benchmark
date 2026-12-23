Part, not a section. One wide row: poster, title, metadata, a status line and an optional download icon; not a downloads list.
DownloadsList is built from these rows. Do not take the whole list, and do not use it as the continue-watching shelf.
Copy one of these:
- Free — <BroadPosterBlock posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" statusText="Бесплатно" />.
- By subscription — <BroadPosterBlock posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" status="subscription" statusText="По подписке" />.
- Downloaded — <BroadPosterBlock posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" status="success" statusText="42 МБ" showDownload />.
- Error — <BroadPosterBlock posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" status="error" statusText="Что-то пошло не так" />.
- With age badge — <BroadPosterBlock posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" showAgeBadge age="18+" />.
- No poster — <BroadPosterBlock showPoster={false} status="preorder" />.

## Use

`window.Ivi.BroadPosterBlock`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Free
(
            <BroadPosterBlock
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                statusText="Бесплатно"
            />
        )

// By subscription
(
            <BroadPosterBlock
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                status="subscription"
                statusText="По подписке"
            />
        )

// Downloaded
(
            <BroadPosterBlock
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                status="success"
                statusText="42 МБ"
                showDownload
            />
        )

// Error
(
            <BroadPosterBlock
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                status="error"
                statusText="Что-то пошло не так"
            />
        )

// With age badge
(
            <BroadPosterBlock
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                showAgeBadge
                age="18+"
            />
        )

// No poster
<BroadPosterBlock title="13 клиническая" showPoster={false} statusText="Предзаказ" status="preorder" />
```

## Props

```ts
type StatusType = 'default' | 'success' | 'subscription' | 'error' | 'preorder';

type BroadPosterBlockProps = {
    loading?: 'eager' | 'lazy';
    posterImage?: ImagePath;
    title?: Text;
    subtitle?: Multiline;
    duration?: Text;
    status?: StatusType;
    statusText?: Text;
    showPoster?: boolean;
    showDownload?: boolean;
    showAgeBadge?: boolean;
    age?: '0+' | '6+' | '12+' | '16+' | '18+';
    className?: Text;
};

type BroadPosterBlockLayout = 'plain' | 'download';
```
