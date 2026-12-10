"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getToken, login } from "@/lib/api";

const inputClass =
  "w-full rounded-2xl border border-white/10 bg-ink px-4 py-3.5 text-base outline-none";

export function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (getToken()) router.replace("/admin/dashboard");
  }, [router]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await login(username.trim(), password);
      router.push("/admin/dashboard");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Login failed");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="username" className="mb-1.5 block text-sm font-semibold">
          Username
        </label>
        <input
          id="username"
          required
          autoComplete="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-semibold">
          Password
        </label>
        <input
          id="password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className={inputClass}
        />
      </div>
      {error ? (
        <p className="rounded-2xl bg-red-950/60 px-4 py-3 text-sm text-red-100">{error}</p>
      ) : null}
      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-full bg-brand px-5 py-3.5 font-semibold text-ink disabled:opacity-60"
      >
        {saving ? "Checking..." : "Log in"}
      </button>
      <p className="text-xs leading-5 text-muted">
        Local demo login from backend/.env: username admin, password lahorebites.
        Change that password before sharing the server.
      </p>
    </form>
  );
}
