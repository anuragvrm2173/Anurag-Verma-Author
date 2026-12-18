export default function Loading() {
  return (
    <div className="cinematic-vignette min-h-[65vh] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl animate-pulse space-y-8">
        <div className="space-y-3 border-b border-[#E5DACB] pb-8">
          <div className="h-3 w-40 rounded-full bg-[#E5DACB]" />
          <div className="h-10 w-3/4 max-w-xl rounded-xl bg-[#EDE2D2]" />
          <div className="h-4 w-2/3 max-w-lg rounded-lg bg-[#EDE2D2]/80" />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="h-64 rounded-2xl border border-[#E5DACB] bg-white/80" />
          <div className="h-64 rounded-2xl border border-[#E5DACB] bg-white/80" />
          <div className="h-64 rounded-2xl border border-[#E5DACB] bg-white/80" />
        </div>
      </div>
    </div>
  );
}
