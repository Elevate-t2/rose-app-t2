export default function UpdateProductLoading() {
  return (
    <div className="rounded-2xl bg-bg-plain p-6">
      <div className="max-w-3xl space-y-6" aria-busy="true">
        <div className="h-8 w-2/3 animate-pulse rounded-lg bg-bg-muted" />
        <div className="h-12 animate-pulse rounded-xl bg-bg-muted" />
        <div className="h-40 animate-pulse rounded-xl bg-bg-muted" />
        <div className="h-12 animate-pulse rounded-xl bg-bg-muted" />
        <div className="h-12 animate-pulse rounded-xl bg-bg-muted" />
      </div>
    </div>
  );
}
