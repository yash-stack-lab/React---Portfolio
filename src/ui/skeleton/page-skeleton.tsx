import { Skeleton } from './Skeleton';

export function PageSkeleton() {
  return (
    <div style={{ padding: '48px 24px', maxWidth: 1440, marginInline: 'auto' }}>
      <div style={{ display: 'grid', gap: 16 }}>
        <Skeleton shape="line" width="30%" />
        <Skeleton shape="line" width="60%" size="heading" />
        <Skeleton shape="line" width="45%" />
        <div style={{ marginTop: 24, display: 'grid', gap: 12 }}>
          <Skeleton shape="block" width="100%" height="160px" />
          <Skeleton shape="block" width="100%" height="160px" />
        </div>
      </div>
    </div>
  );
}
