import { useSignIn } from "@clerk/clerk-react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Mail, CheckCircle2, ArrowLeft, Loader2 } from "lucide-react";

export const Route = createFileRoute("/forgot-password")({
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const { signIn, isLoaded } = useSignIn();
  const navigate = useNavigate();

  const [email, setEmail] = useState(localStorage.getItem("reset_email") || "");
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const inputsRef = useRef<HTMLInputElement[]>([]);
  const [password, setPassword] = useState("");
  const [step, setStep] = useState<"email" | "reset">("email");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [success, setSuccess] = useState(false);

  const strength = useMemo(() => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  }, [password]);

  if (!isLoaded || !signIn) {
    return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;
  }

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      await signIn.create({ strategy: "reset_password_email_code", identifier: email });
      localStorage.setItem("reset_email", email);
      setStep("reset");
      setCooldown(30);
      setTimeout(() => inputsRef.current[0]?.focus(), 100);
    } catch (err: any) {
      setError(err.errors?.[0]?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async () => {
    setIsLoading(true);
    setError("");

    try {
      const result = await signIn.attemptFirstFactor({
        strategy: "reset_password_email_code",
        code: code.join(""),
        password,
      });

      if (result.status === "complete") {
        setSuccess(true);
        setTimeout(() => navigate({ to: "/" }), 1500);
      }
    } catch (err: any) {
      const msg = err.errors?.[0]?.message || "Invalid code";
      setError(msg);
      setShake(true);
      setTimeout(() => setShake(false), 400);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData("text").slice(0, 6);
    if (!/^[0-9]+$/.test(pasted)) return;
    const newCode = pasted.split("");
    setCode([...newCode, ...Array(6 - newCode.length).fill("")]);
  };

  useEffect(() => {
    if (step === "reset" && code.every((d) => d !== "") && password.length >= 8 && !isLoading) {
      handleResetPassword();
    }
  }, [code]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const interval = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(interval);
  }, [cooldown]);

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#050505] text-white">

      {/* Ambient Background (same system as landing) */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-20 -left-32 w-105 h-105 rounded-full bg-[#6e5548]/10 blur-[140px]" />
        <div className="absolute bottom-20 -right-32 w-105 h-105 rounded-full bg-[#2d241f]/20 blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.03),transparent_40%)]" />
      </div>

      <div className="w-full max-w-md px-4">

        <div className="rounded-[28px] border border-white/10 bg-white/3 backdrop-blur-2xl p-8 shadow-[0_30px_100px_rgba(0,0,0,0.6)]">

          {/* Icon */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-linear-to-br from-[#4a372d] via-[#2a211d] to-[#111111] flex items-center justify-center shadow-[0_0_40px_rgba(74,55,45,0.35)]">
              {success ? (
                <CheckCircle2 className="text-white w-7 h-7" />
              ) : (
                <Mail className="text-white w-7 h-7" />
              )}
            </div>

            <h2 className="text-2xl font-semibold tracking-tight">
              {success
                ? "Password reset successful"
                : step === "email"
                  ? "Forgot password"
                  : "Reset password"}
            </h2>

            <p className="text-white/45 mt-2 text-sm">
              {success
                ? "Redirecting to sign in..."
                : "Secure your account with a new password"}
            </p>
          </div>

          {success ? (
            <p className="text-center text-white/40 text-sm">
              Redirecting...
            </p>
          ) : step === "email" ? (

            <form onSubmit={handleSendCode} className="space-y-5">

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                disabled={isLoading}
                className="w-full bg-white/4 border border-white/10 rounded-2xl py-4 px-5 text-white placeholder:text-white/25 focus:outline-none focus:border-[#6e5548] transition-all"
              />

              {error && (
                <p className="text-red-400 text-sm text-center">{error}</p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded-2xl bg-linear-to-br from-[#4a372d] via-[#2a211d] to-[#111111] border border-white/10 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send code"
                )}
              </button>

            </form>

          ) : (

            <div className="space-y-6">

              <button
                onClick={() => setStep("email")}
                disabled={isLoading}
                className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>

              {/* OTP */}
              <div className={`flex justify-between gap-2 ${shake ? "animate-shake" : ""}`} onPaste={handlePaste}>
                {code.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => { if (el) inputsRef.current[i] = el; }}
                    value={digit}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (!/^[0-9]?$/.test(val)) return;
                      const newCode = [...code];
                      newCode[i] = val;
                      setCode(newCode);
                      if (val && i < 5) inputsRef.current[i + 1]?.focus();
                    }}
                    maxLength={1}
                    disabled={isLoading}
                    className="w-12 h-14 text-center bg-white/4 border border-white/10 rounded-xl text-white text-lg focus:outline-none focus:border-[#6e5548]"
                  />
                ))}
              </div>

              {/* Password */}
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="New password"
                disabled={isLoading}
                className="w-full bg-white/4 border border-white/10 rounded-2xl py-4 px-5 text-white placeholder:text-white/25 focus:outline-none focus:border-[#6e5548]"
              />

              {/* Strength */}
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-linear-to-r from-[#3b2a22] via-[#6e5548] to-[#b79d90] transition-all duration-300"
                  style={{ width: `${(strength / 4) * 100}%` }}
                />
              </div>

              {error && (
                <p className="text-red-400 text-sm text-center">{error}</p>
              )}

              <button
                onClick={handleResetPassword}
                disabled={isLoading || code.some(d => d === "") || password.length < 8}
                className="w-full py-4 rounded-2xl bg-linear-to-br from-[#4a372d] via-[#2a211d] to-[#111111] border border-white/10 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Resetting...
                  </>
                ) : (
                  "Reset password"
                )}
              </button>

              <p className="text-center text-sm text-white/30">
                {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend"}
              </p>

            </div>
          )}
        </div>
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

    </main>
  );
}