import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { authClient } from "../lib/auth-client";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"email" | "otp">("email");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSendOtp = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await authClient.emailOtp.sendVerificationOtp({
        email,
        type: "sign-in",
      });
      if (result.error) {
        setError(result.error.message || "Failed to send OTP");
      } else {
        setStep("otp");
      }
    } catch {
      setError("Failed to send OTP");
    }
    setLoading(false);
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await authClient.signIn.emailOtp({
        email,
        otp,
      });
      if (result.error) {
        setError(result.error.message || "Invalid OTP");
      } else if (result.data) {
        navigate({ to: "/" });
      }
    } catch {
      setError("Failed to verify OTP");
    }
    setLoading(false);
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}/haiii`,
      });
    } catch {
      setError("Failed to sign in with Google");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <div className="w-full max-w-md space-y-6 rounded-lg bg-slate-800 p-8 shadow-xl">
        <div className="text-center">
          <h1 className="font-bold text-2xl text-white">Sign In</h1>
          <p className="mt-2 text-gray-400 text-sm">
            Enter your email to receive a verification code
          </p>
        </div>

        {error && (
          <div className="rounded bg-red-500/10 p-3 text-center text-red-400 text-sm">
            {error}
          </div>
        )}

        {step === "email" ? (
          <div className="space-y-4">
            <div>
              <label
                className="mb-1 block text-gray-300 text-sm"
                htmlFor="email"
              >
                Email
              </label>
              <input
                className="w-full rounded border border-slate-600 bg-slate-700 p-3 text-white placeholder-gray-400 focus:border-cyan-500 focus:outline-none"
                id="email"
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                type="email"
                value={email}
              />
            </div>
            <button
              className="w-full rounded bg-cyan-600 p-3 font-medium text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={loading || !email}
              onClick={handleSendOtp}
              type="button"
            >
              {loading ? "Sending..." : "Send Code"}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-gray-300 text-sm" htmlFor="otp">
                Verification Code
              </label>
              <input
                className="w-full rounded border border-slate-600 bg-slate-700 p-3 text-center font-mono text-2xl text-white tracking-widest placeholder-gray-400 focus:border-cyan-500 focus:outline-none"
                id="otp"
                maxLength={6}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="000000"
                type="text"
                value={otp}
              />
            </div>
            <button
              className="w-full rounded bg-cyan-600 p-3 font-medium text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={loading || otp.length !== 6}
              onClick={handleVerifyOtp}
              type="button"
            >
              {loading ? "Verifying..." : "Verify"}
            </button>
            <button
              className="w-full p-3 text-gray-400 transition hover:text-white"
              onClick={() => {
                setStep("email");
                setOtp("");
              }}
              type="button"
            >
              Back
            </button>
          </div>
        )}

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-slate-600 border-t" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-slate-800 px-2 text-gray-400">Or</span>
          </div>
        </div>

        <button
          className="flex w-full items-center justify-center gap-2 rounded border border-slate-600 bg-slate-700 p-3 text-white transition hover:bg-slate-600"
          onClick={handleGoogleSignIn}
          type="button"
        >
          <GoogleIcon />
          Continue with Google
        </button>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg
      aria-label="Google"
      fill="currentColor"
      height="20"
      role="img"
      viewBox="0 0 24 24"
      width="20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Google</title>
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}
