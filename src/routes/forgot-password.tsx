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
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 -left-20 w-72 h-72 bg-[#645AE1] rounded-full blur-[120px] opacity-40" />
        <div className="absolute bottom-20 -right-20 w-80 h-80 bg-[#8B98EC] rounded-full blur-[120px] opacity-40" />
      </div>

      <div className="w-full max-w-md px-4">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">

          <div className="text-center mb-6">
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-linear-to-br from-[#645AE1] to-[#8B98EC] flex items-center justify-center">
              {success ? <CheckCircle2 className="text-white w-6 h-6" /> : <Mail className="text-white w-6 h-6" />}
            </div>
            <h2 className="text-2xl font-semibold text-white">
              {success ? "Password reset successful" : step === "email" ? "Forgot password" : "Reset password"}
            </h2>
          </div>

          {success ? (
            <p className="text-center text-[#868691]">Redirecting to sign in...</p>
          ) : step === "email" ? (
            <form onSubmit={handleSendCode} className="space-y-5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder:text-[#868691] focus:outline-none focus:border-purple-500 transition-all"
                required
                disabled={isLoading}
              />
              {error && <p className="text-red-400 text-sm text-center">{error}</p>}
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-linear-to-r from-[#645AE1] to-[#8B98EC] py-3 rounded-xl text-white hover:scale-105 transition disabled:opacity-50 disabled:hover:scale-100 cursor-pointer flex items-center justify-center gap-2"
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
            <div className="space-y-5">
              <button 
                onClick={() => setStep("email")} 
                disabled={isLoading}
                className="flex items-center gap-2 text-sm text-[#868691] hover:text-white transition"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>

              <div className={`flex justify-between gap-2 ${shake ? "animate-shake" : ""}`} onPaste={handlePaste}>
                {code.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => {
                      if (el) inputsRef.current[i] = el;
                    }}
                    value={digit}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (!/^[0-9]?$/.test(val)) return;
                      const newCode = [...code];
                      newCode[i] = val;
                      setCode(newCode);
                      if (val && i < 5) inputsRef.current[i + 1]?.focus();
                    }}
                    className="w-12 h-14 text-center bg-white/5 border border-white/10 rounded-xl text-white text-lg focus:outline-none focus:border-purple-500 transition-all"
                    maxLength={1}
                    disabled={isLoading}
                  />
                ))}
              </div>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="New password"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder:text-[#868691] focus:outline-none focus:border-purple-500 transition-all"
                disabled={isLoading}
              />

              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-linear-to-r from-red-400 via-yellow-400 to-green-400 transition-all duration-300" style={{ width: `${(strength / 4) * 100}%` }} />
              </div>

              {error && <p className="text-red-400 text-sm text-center">{error}</p>}

              <button 
                onClick={handleResetPassword} 
                disabled={isLoading || code.some(d => d === "") || password.length < 8}
                className="w-full bg-linear-to-r from-[#645AE1] to-[#8B98EC] py-3 rounded-xl text-white hover:scale-105 transition disabled:opacity-50 disabled:hover:scale-100 cursor-pointer flex items-center justify-center gap-2"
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

              <p className="text-center text-sm text-[#868691]">
                {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend"}
              </p>
            </div>
          )}
        </div>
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
    </main>
  );
}