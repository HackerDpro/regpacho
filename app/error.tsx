// app/error.tsx
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 to-blue-700">
      <div className="text-center text-white px-4">
        <h2 className="text-4xl font-bold mb-4">Something went wrong!</h2>
        <p className="text-xl mb-8 text-blue-100">
          We apologize for the inconvenience. Please try again or contact us for assistance.
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => reset()}
            className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-blue-50 transition"
          >
            Try Again
          </button>
          <a
            href="/"
            className="bg-blue-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-400 transition"
          >
            Go Home
          </a>
        </div>
      </div>
    </div>
  );
}
