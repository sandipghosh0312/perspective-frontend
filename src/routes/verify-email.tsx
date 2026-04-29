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
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 -left-20 w-72 h-72 bg-[#645AE1] rounded-full blur-[120px] opacity-40" />
        <div className="absolute bottom-20 -right-20 w-80 h-80 bg-[#8B98EC] rounded-full blur-[120px] opacity-40" />
      </div>
      <div className="w-full max-w-md px-4">{children}</div>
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
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  return (
    <AuthLayout>
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-linear-to-br from-[#645AE1] to-[#8B98EC] flex items-center justify-center">
            {success ? <CheckCircle2 className="text-white w-6 h-6" /> : <Mail className="text-white w-6 h-6" />}
          </div>
          <h2 className="text-2xl font-semibold text-white">
            {success ? "Email verified" : "Verify your email"}
          </h2>
          {!success && (
            <p className="text-[#868691] text-sm mt-2">
              Code sent to {email.replace(/(.{2}).+(@.+)/, "$1***$2")}
            </p>
          )}
        </div>

        {success ? (
          <p className="text-center text-[#868691]">Redirecting...</p>
        ) : (
          <div className="space-y-5">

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
                  className="w-12 h-14 text-center text-lg bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/40 transition-all duration-200"
                />
              ))}
            </div>

            {error && <p className="text-red-400 text-sm text-center">{error}</p>}

            <button
              onClick={handleVerify}
              disabled={isLoading}
              className="w-full bg-linear-to-r from-[#645AE1] to-[#8B98EC] text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all disabled:opacity-70"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Verify
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            {/* Resend */}
            <p className="text-center text-sm text-[#868691]">
              Didn’t receive code?{' '}
              <button
                disabled={cooldown > 0}
                onClick={async () => {
                  await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
                  setCooldown(30);
                }}
                className="text-purple-400 hover:text-purple-300 disabled:opacity-50"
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
          25%{transform:translateX(-5px)}
          50%{transform:translateX(5px)}
          75%{transform:translateX(-5px)}
        }
        .animate-shake{animation:shake 0.3s}
      `}</style>
    </AuthLayout>
  );
}
