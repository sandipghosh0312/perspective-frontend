import { useClerk } from "@clerk/clerk-react";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/sso-callback")({
    component: SSOCallbackPage,
});

function SSOCallbackPage() {
    const { handleRedirectCallback } = useClerk();
    const router = useRouter();
    const [error, setError] = useState("");

    useEffect(() => {
        const complete = async () => {
            try {
                await handleRedirectCallback({
                    signInFallbackRedirectUrl: "/",
                    signUpFallbackRedirectUrl: "/",
                });
                router.navigate({ to: "/" });
            } catch (err) {
                console.error(err);
                setError("Unable to complete Google sign up.");
            }
        };

        complete();
    }, [handleRedirectCallback]);

    return (
        <main className="min-h-screen flex items-center justify-center bg-[#050505] text-white">
            <div className="text-center">
                {error ? (
                    <>
                        <p className="mb-4 text-red-400">{error}</p>

                        <button
                            onClick={() => router.navigate({ to: "/signup" })}
                            className="px-6 py-3 rounded-xl bg-[#645AE1]"
                        >
                            Back to Signup
                        </button>
                    </>
                ) : (
                    <>
                        <Loader2 className="w-10 h-10 animate-spin mx-auto mb-4" />
                        <p>Completing sign up...</p>
                    </>
                )}
            </div>
        </main>
    );
}