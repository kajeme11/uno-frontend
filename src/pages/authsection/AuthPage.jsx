import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";

function mapError(err) {
  const code = err?.error;
  if (!code) return "Something went wrong";

  switch (code) {
    case "EMAIL_IN_USE":
      return "That email is already in use";
    case "USERNAME_IN_USE":
      return "That username is already in use";
    case "INVALID_CREDENTIALS":
      return "Invalid email/username or password";
    case "UNAUTHENTICATED":
      return "Please log in";
    case "VALIDATION_ERROR":
      return err?.details?.[0]?.msg || "Please check your inputs";
    default:
      return code;
  }
}

export const AuthPage = () => {
  const navigate = useNavigate();
  const { user, loading, login, register } = useAuth();

  const [mode, setMode] = useState("login"); //loggin || register
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  //if already logged in, skip auth page
  useEffect(() => {
    if (!loading && user) navigate("/lobby", { replace: true });
  }, [loading, user, navigate]);

  const canSubmit = useMemo(() => {
    if (busy) return false;
    if (!password) return false;
    if (mode === "login") return identifier.trim().length > 0;
    if (!email.trim() || !username.trim()) return false;
    if (password.length < 8) return false;
    if (confirm !== password) return false;

    return true;
  }, [mode, busy, email, username, identifier, password, confirm]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (mode === "register" && confirm !== password) {
      setError("Passwords do not match");
      return;
    }
    setBusy(true);
    try {
      if (mode === "login") {
        await login(identifier.trim(), password);
      } else {
        await register(identifier.trim(), username.trim(), password);
      }
      navigate("/lobby");
    } catch (err) {
      setError(mapError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-slate-900/70 border border-slate-800 shadow-xl">
        <div className="p-6">
          <div className="flex items-baseline justify-between">
            <h1 className="text-2xl font-semibold tracking-tight">UNO</h1>
            <span className="text-xs text-slate-400">
              React + Express + MySQL
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-400">
            {mode === "login"
              ? "Log in to join a room."
              : "Create an account to start playing."}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2 rounded-lg bg-slate-950/60 p-1 border border-slate-800">
            <button
              type="button"
              className={`rounded-md px-3 py-2 text-sm ${
                mode === "login"
                  ? "bg-slate-800"
                  : "text-slate-300 hover:bg-slate-900"
              }`}
              onClick={() => {
                setMode("login");
                setError("");
              }}
            >
              Login
            </button>
            <button
              type="button"
              className={`rounded-md px-3 py-2 text-sm ${
                mode === "register"
                  ? "bg-slate-800"
                  : "text-slate-300 hover:bg-slate-900"
              }`}
              onClick={() => {
                setMode("register");
                setError("");
              }}
            >
              Create account
            </button>
          </div>

          {error ? (
            <div className="mt-4 rounded-lg border border-red-900/60 bg-red-950/40 px-3 py-2 text-sm text-red-200">
              {error}
            </div>
          ) : null}

          <form onSubmit={onSubmit} className="mt-5 space-y-4">
            {mode === "register" ? (
              <>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Email
                  </label>
                  <input
                    className="mt-1 w-full rounded-lg bg-slate-950/60 border border-slate-800 px-3 py-2 outline-none focus:border-slate-600"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Username
                  </label>
                  <input
                    className="mt-1 w-full rounded-lg bg-slate-950/60 border border-slate-800 px-3 py-2 outline-none focus:border-slate-600"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    type="text"
                    autoComplete="username"
                    placeholder="kajeme_123"
                    required
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    Letters, numbers, underscore.
                  </p>
                </div>
              </>
            ) : (
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Email or username
                </label>
                <input
                  className="mt-1 w-full rounded-lg bg-slate-950/60 border border-slate-800 px-3 py-2 outline-none focus:border-slate-600"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  type="text"
                  autoComplete="username"
                  placeholder="email or username"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Password
              </label>
              <input
                className="mt-1 w-full rounded-lg bg-slate-950/60 border border-slate-800 px-3 py-2 outline-none focus:border-slate-600"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
                placeholder="••••••••"
                required
              />
              {mode === "register" ? (
                <p className="mt-1 text-xs text-slate-500">
                  Minimum 8 characters.
                </p>
              ) : null}
            </div>

            {mode === "register" ? (
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Confirm password
                </label>
                <input
                  className="mt-1 w-full rounded-lg bg-slate-950/60 border border-slate-800 px-3 py-2 outline-none focus:border-slate-600"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  type="password"
                  autoComplete="new-password"
                  placeholder="••••••••"
                  required
                />
              </div>
            ) : null}

            <button
              type="submit"
              disabled={!canSubmit}
              className={`w-full rounded-lg px-3 py-2 font-medium transition ${
                canSubmit
                  ? "bg-indigo-600 hover:bg-indigo-500"
                  : "bg-slate-800 text-slate-400 cursor-not-allowed"
              }`}
            >
              {busy
                ? "Please wait..."
                : mode === "login"
                ? "Login"
                : "Create account"}
            </button>
          </form>
        </div>

        <div className="border-t border-slate-800 px-6 py-4 text-xs text-slate-500">
          Tip: After login, you’ll land in the Lobby where we’ll create/join
          rooms next.
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
