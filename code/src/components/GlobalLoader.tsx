"use client";

export default function GlobalLoader() {
  return (
    <div className="fixed inset-0 bg-navy flex justify-center items-center z-[99999]">
      <div className="animate-spin rounded-full h-8 w-8 border-2 border-white/15 border-t-brand"></div>
    </div>
  );
}
