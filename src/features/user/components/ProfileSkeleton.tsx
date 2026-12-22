export default function ProfileSkeleton() {

    return (

        <div
            role="status"
            aria-label="Loading profile"
            className="min-h-screen bg-gray-50"
        >

            <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">

                <div className="mb-8 space-y-3">

                    <div className="h-4 w-48 animate-pulse rounded bg-gray-200" />

                    <div className="h-8 w-40 animate-pulse rounded bg-gray-200" />

                </div>

                <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">

                    {/* Sidebar skeleton */}

                    <div className="h-fit rounded-2xl border border-gray-200 bg-white p-6">

                        <div className="mx-auto mb-4 h-20 w-20 animate-pulse rounded-full bg-gray-200" />

                        <div className="mx-auto mb-3 h-5 w-32 animate-pulse rounded bg-gray-200" />

                        <div className="mx-auto mb-8 h-4 w-40 animate-pulse rounded bg-gray-100" />

                        <div className="space-y-4">

                            {Array.from({
                                length: 6
                            }).map((_, index) => (

                                <div
                                    key={index}
                                    className="h-10 animate-pulse rounded-lg bg-gray-100"
                                />

                            ))}

                        </div>

                    </div>


                    {/* Profile skeleton */}

                    <div className="rounded-2xl border border-gray-200 bg-white p-8">

                        <div className="mb-8 flex items-center gap-6">

                            <div className="h-28 w-28 animate-pulse rounded-full bg-gray-200" />

                            <div className="space-y-3">

                                <div className="h-5 w-36 animate-pulse rounded bg-gray-200" />

                                <div className="h-4 w-44 animate-pulse rounded bg-gray-100" />

                                <div className="h-9 w-32 animate-pulse rounded bg-gray-200" />

                            </div>

                        </div>

                        <div className="mb-8 border-t" />

                        <div className="grid gap-6 md:grid-cols-2">

                            {Array.from({
                                length: 5
                            }).map((_, index) => (

                                <div
                                    key={index}
                                    className={`space-y-3 ${
                                        index === 0
                                            ? "md:col-span-2"
                                            : ""
                                    }`}
                                >

                                    <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />

                                    <div className="h-12 animate-pulse rounded-lg bg-gray-100" />

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}