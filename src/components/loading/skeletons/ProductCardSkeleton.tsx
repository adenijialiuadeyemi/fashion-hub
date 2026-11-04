interface ProductCardSkeletonProps {
  number: number;
  shop?: boolean;
}

export default function ProductCardSkeleton({
  number,
  shop,
}: ProductCardSkeletonProps) {
  return (
    <div className="my-10 grid grid-cols-2 gap-6  md:grid-cols-4 lg:grid-cols-5">
      {Array.from({ length: number }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-2xl border bg-background"
        >
          <div className="aspect-4/5 bg-surface" />

          <div className="space-y-3 p-4">
            <div className="h-4 w-3/4 rounded bg-surface" />
            <div className="h-5 w-1/3 rounded bg-surface" />
          </div>
        </div>
      ))}
    </div>
  );
}
