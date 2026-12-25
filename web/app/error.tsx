"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen px-6 py-16 md:px-12">
      <h1 className="font-head text-2xl font-bold">Could not load stories</h1>
      <p className="mt-3 max-w-prose text-soft">
        The site could not reach the news API. Check that the API is running, then try again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white"
      >
        Try again
      </button>
    </div>
  );
}
