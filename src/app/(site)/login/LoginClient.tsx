"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import Mark from "@/components/brand/Mark";

const inputClass = "input";

const btnPrimary = "btn btn-solid w-full";

const btnSecondary = "btn btn-line w-full";

const withNotice = (path: string) => `${path}${path.includes("?") ? "&" : "?"}signed_in=1`;

export default function LoginClient({ next, message }: { next: string | null; message: string | null }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [problem, setProblem] = useState(message);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setProblem("Enter your email and password.");
      return;
    }
    setLoading(true);
    setProblem(null);
    try {
      const res = await signIn("credentials", { email: email.trim(), password, redirect: false });
      if (res?.ok && !res.error) {
        // Stay on this address, where the sign-in was just stored.
        window.location.assign(withNotice(next ?? "/admin"));
        return;
      }
      setProblem(
        res?.error === "CredentialsSignin"
          ? "That email and password do not match. Check both and try again."
          : res?.error === "TooManyTries"
            ? "Too many wrong passwords. Please wait 15 minutes and try again."
            : "Sign-in could not be checked just now. Please try again in a minute."
      );
    } catch {
      setProblem("The site could not be reached. Check your connection and try again.");
    }
    setLoading(false);
  };

  const handleGoogle = () => {
    setLoadingGoogle(true);
    signIn("google", { callbackUrl: withNotice(next ?? "/profile") }).catch(() => {
      setLoadingGoogle(false);
      setProblem("Google sign-in could not start. Check your connection and try again.");
    });
  };

  return (
    <div className="flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div>
          <div className="flex flex-col items-center w-full">
            <Mark className="mb-6 h-16 w-auto" />
            <h1 className="display d2">
              Sign in
            </h1>
            <p className="soft mt-3 mb-8 text-center">
              Society staff sign in with email. Everyone else can use Google.
            </p>

            {problem && (
              <p role="alert" className="mb-6 w-full rounded-2xl border border-error px-4 py-3 text-error">
                {problem}
              </p>
            )}

            <form noValidate onSubmit={handleCredentialsSubmit} className="w-full space-y-4 mb-6">
              <div>
                <label htmlFor="email" className="field-label mb-1.5 block">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className={inputClass}
                  disabled={loading}
                />
              </div>
              <div>
                <label htmlFor="password" className="field-label mb-1.5 block">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={inputClass}
                  disabled={loading}
                />
                <label className="mt-3 flex w-fit cursor-pointer items-center gap-2.5">
                  <input type="checkbox" checked={showPassword} onChange={(e) => setShowPassword(e.target.checked)} className="size-5 accent-leaf" />
                  Show password
                </label>
              </div>
              <button type="submit" disabled={loading} className={btnPrimary}>
                {loading ? "Signing in..." : "Sign in with email"}
              </button>
            </form>

            <div className="w-full flex items-center gap-3 mb-6">
              <span className="flex-1 h-px bg-border" />
              <span className="text-xs text-muted">or</span>
              <span className="flex-1 h-px bg-border" />
            </div>

            <button
              type="button"
              onClick={handleGoogle}
              disabled={loadingGoogle}
              className={`${btnSecondary} disabled:opacity-50`}
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continue with Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
