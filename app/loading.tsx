

export default function Loading() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#F3EEE3]">
      {/* Loading Spinner */}
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#DDD5C7] border-t-[#87947A]" />

      {/* Loading Message */}
      <p className="mt-6 text-base font-medium text-[#393B32]">
        Please wait while we load your content...
      </p>
    </main>
  );
}
