import { Skeleton } from '@mui/material';

export default function ClientsSkeleton() {
  return (
    <div>
      <Skeleton variant="text" width={200} height={40} />
      <Skeleton variant="rectangular" width="100%" height={50} />
      <Skeleton variant="rectangular" width="100%" height={50} />
      <Skeleton variant="rectangular" width="100%" height={50} />
    </div>
  );
}
