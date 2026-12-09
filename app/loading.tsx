
export default function Loading() {
    return (
        <main className="flex min-h-screen items-center justify-center">
            <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-600 mx-auto mb-4"></div>
                <p className="text-lg font-medium">Loading ShipYard...</p>
            </div>
        </main>
    );
}

