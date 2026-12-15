"use client";

import { useEffect } from "react";
import "./globals.css";

export default function GlobalError({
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
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
          <h2 className="font-bold text-3xl text-[#075985]">
            Something went wrong
          </h2>
          <p className="mt-4 text-[#414141]">
            {error.message || "An unexpected error occurred. Please try again."}
          </p>
          {error.digest && (
            <p className="mt-2 text-sm text-gray-500">
              Error ID: {error.digest}
            </p>
          )}
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="mt-6 bg-[#075985] text-white font-bold rounded-[10px] py-2 px-6"
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
