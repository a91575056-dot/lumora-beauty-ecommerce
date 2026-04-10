export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div className="space-y-3 text-center">
        <p className="font-display text-3xl">LUMORA</p>
        <div className="mx-auto h-[2px] w-44 overflow-hidden rounded-full bg-lumora-rose/30">
          <span className="block h-full w-1/2 animate-pulse rounded-full bg-lumora-brown" />
        </div>
        <p className="text-xs uppercase tracking-[0.2em] text-lumora-muted">
          Loading experience
        </p>
      </div>
    </div>
  );
}
