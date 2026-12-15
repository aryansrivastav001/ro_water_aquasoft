"use client";

import { useEffect } from "react";

export default function AppError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container py-24 flex flex-col items-center text-center">
      <h2 className="font-bold text-3xl text-[#075985]">
        Something went wrong
      </h2>
      <p className="mt-4 text-[#414141]">
        {error.message || "An unexpected error occurred. Please try again."}
      </p>
      {error.digest && (
        <p className="mt-2 text-sm text-gray-500">Error ID: {error.digest}</p>
      )}
      <button
        type="button"
        onClick={() => unstable_retry()}
        className="mt-6 bg-[#075985] text-white font-bold rounded-[10px] py-2 px-6 hover:bg-sky-800"
      >
        Try Again
      </button>
    </div>
  );
}
