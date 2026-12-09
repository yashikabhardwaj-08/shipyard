
"use client";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center text-center p-6">
            <h2 className="text-2xl font-bold mb-3">
                Something went wrong!
            </h2>

            <p className="mb-4">
                We couldn't load this page. Please try again.
            </p>

            <button
                onClick={() => reset()}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
                Try Again
            </button>
        </main>
    );
}

