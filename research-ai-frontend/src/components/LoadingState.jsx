export function SkeletonBlock({ className = '' }) {
  return (
    <div
      className={`rounded-lg bg-[linear-gradient(110deg,#161B26_8%,#1D2330_18%,#161B26_33%)] bg-[length:200%_100%] animate-shimmer ${className}`}
    />
  )
}

export default function LoadingState() {
  return (
    <div className="space-y-3 animate-fadeUp">
      <SkeletonBlock className="h-6 w-2/3" />
      <SkeletonBlock className="h-4 w-full" />
      <SkeletonBlock className="h-4 w-5/6" />
      <SkeletonBlock className="h-4 w-3/4" />
      <div className="grid grid-cols-2 gap-3 pt-2">
        <SkeletonBlock className="h-20" />
        <SkeletonBlock className="h-20" />
      </div>
    </div>
  )
}
