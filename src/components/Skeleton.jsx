export function SkeletonLine({ className = '' }) {
  return <div className={`skeleton-shimmer rounded-lg ${className}`} />
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/60 bg-white/50 p-4 dark:border-white/10 dark:bg-white/5">
      <SkeletonLine className="mb-4 h-36 w-full rounded-2xl" />
      <SkeletonLine className="mb-2 h-4 w-3/4" />
      <SkeletonLine className="h-4 w-1/2" />
    </div>
  )
}

export function CatalogSkeletonGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function HeroSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SkeletonLine className="mx-auto mb-6 h-14 max-w-xl rounded-2xl" />
      <SkeletonLine className="mx-auto mb-3 h-4 max-w-2xl" />
      <SkeletonLine className="mx-auto mb-10 h-4 max-w-xl" />
      <div className="flex justify-center gap-4">
        <SkeletonLine className="h-12 w-40 rounded-2xl" />
        <SkeletonLine className="h-12 w-44 rounded-2xl" />
      </div>
    </div>
  )
}
