import { useSignUp } from "@clerk/clerk-react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Mail, ArrowRight, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/verify-email")({
  component: VerifyEmailPage,
});

// ===== Shared Auth Layout =====
function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#050505] text-white">

      {/* Ambient Background (same as main app) */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-24 -left-32 w-105 h-105 rounded-full bg-[#6e5548]/10 blur-[140px]" />
        <div className="absolute bottom-24 -right-32 w-105 h-105 rounded-full bg-[#2d241f]/20 blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.03),transparent_40%)]" />
      </div>

      <div className="w-full max-w-md px-4">
        {children}
      </div>
    </main>
  );
}

function VerifyEmailPage() {
  const { signUp, setActive, isLoaded } = useSignUp();
  const navigate = useNavigate();

  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [masked, setMasked] = useState<boolean[]>(Array(6).fill(false));
  const inputsRef = useRef<HTMLInputElement[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const [success, setSuccess] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const email = localStorage.getItem("signup_email") || "your email";


  const handleVerify = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const result = await signUp!.attemptEmailAddressVerification({
        code: code.join(""),
      });

      if (result.status === "complete") {
        await setActive!({ session: result.createdSessionId });
        setSuccess(true);
        setTimeout(() => navigate({ to: "/" }), 1500);
      }
    } catch (err: any) {
      setError(err.errors?.[0]?.message || "Invalid code");
      setShake(true);
      setTimeout(() => setShake(false), 400);
    } finally {
      setIsLoading(false);
    }
  }, [signUp, setActive, code, navigate]);

  const handleChange = (value: string, index: number) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Show digit briefly
    const newMasked = [...masked];
    newMasked[index] = false;
    setMasked(newMasked);

    setTimeout(() => {
      setMasked((prev) => {
        const updated = [...prev];
        updated[index] = true;
        return updated;
      });
    }, 500);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace") {
      const newCode = [...code];

      if (code[index]) {
        newCode[index] = "";
        setCode(newCode);
      } else if (index > 0) {
        inputsRef.current[index - 1]?.focus();
        newCode[index - 1] = "";
        setCode(newCode);
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData("text").slice(0, 6);
    if (!/^[0-9]+$/.test(pasted)) return;
    const newCode = pasted.split("");
    setCode([...newCode, ...Array(6 - newCode.length).fill("")]);
  };


  useEffect(() => {
    if (code.every((d) => d !== "") && isLoaded && signUp) handleVerify();
  }, [code, handleVerify, isLoaded, signUp]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const interval = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(interval);
  }, [cooldown]);

  if (!isLoaded || !signUp) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#050505] text-white relative overflow-hidden">

        {/* same ambient bg */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute top-24 -left-32 w-100 h-100 rounded-full bg-[#6e5548]/10 blur-[140px]" />
          <div className="absolute bottom-24 -right-32 w-100 h-100 rounded-full bg-[#2d241f]/20 blur-[140px]" />
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          <p className="text-white/40 text-sm">Loading...</p>
        </div>
      </main>
    );
  }

  return (
    <AuthLayout>
      <div className="rounded-[28px] border border-white/10 bg-white/3 backdrop-blur-2xl p-8 shadow-[0_30px_100px_rgba(0,0,0,0.6)]">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-linear-to-br from-[#4a372d] via-[#2a211d] to-[#111111] flex items-center justify-center shadow-[0_0_40px_rgba(74,55,45,0.35)]">
            {success ? (
              <CheckCircle2 className="text-white w-7 h-7" />
            ) : (
              <Mail className="text-white w-7 h-7" />
            )}
          </div>

          <h2 className="text-2xl font-semibold tracking-tight">
            {success ? "Email verified" : "Verify your email"}
          </h2>

          {!success && (
            <p className="text-white/40 text-sm mt-2">
              Code sent to {email.replace(/(.{2}).+(@.+)/, "$1***$2")}
            </p>
          )}
        </div>

        {success ? (
          <p className="text-center text-white/40">Redirecting...</p>
        ) : (
          <div className="space-y-6">

            {/* OTP */}
            <div
              className={`flex justify-between gap-2 ${shake ? "animate-shake" : ""}`}
              onPaste={handlePaste}
            >
              {code.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => {
                    if (el) inputsRef.current[i] = el;
                  }}
                  type="text"
                  value={masked[i] ? "•" : digit}
                  onChange={(e) => handleChange(e.target.value, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  maxLength={1}
                  className="
                w-12 h-14 text-center text-lg
                bg-white/4 border border-white/10 rounded-xl
                text-white
                focus:outline-none focus:border-[#6e5548]
                transition-all
              "
                />
              ))}
            </div>

            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}

            {/* Verify Button */}
            <button
              onClick={handleVerify}
              disabled={isLoading}
              className="
            w-full py-4 rounded-2xl
            bg-linear-to-br from-[#4a372d] via-[#2a211d] to-[#111111]
            border border-white/10
            flex items-center justify-center gap-2
            hover:scale-[1.02] active:scale-[0.98]
            transition-all duration-300
          "
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Verify
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Resend */}
            <p className="text-center text-sm text-white/35">
              Didn’t receive code?{" "}
              <button
                disabled={cooldown > 0}
                onClick={async () => {
                  await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
                  setCooldown(30);
                }}
                className="
              text-[#b79d90]
              hover:text-white
              transition
              disabled:opacity-40
            "
              >
                {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend"}
              </button>
            </p>

          </div>
        )}
      </div>

      <style>{`
    @keyframes shake {
      0%,100%{transform:translateX(0)}
      25%{transform:translateX(-4px)}
      50%{transform:translateX(4px)}
      75%{transform:translateX(-4px)}
    }
    .animate-shake{animation:shake 0.3s}
  `}</style>
    </AuthLayout>
  );
}
