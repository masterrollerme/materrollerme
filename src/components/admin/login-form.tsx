"use client";

import { useActionState } from "react";
import { signIn } from "@/lib/admin/actions";
import { initialFormState } from "@/lib/admin/form-state";

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, initialFormState);

  return (
    <div className="admin-login">
      <form action={action} className="admin-login-card grid gap-4">
        <p className="admin-login-brand">
          <img src="/images/uae/logo.webp" alt="" width={28} height={28} />
          Master Roller
        </p>
        <div>
          <h1>Welcome back</h1>
          <p className="admin-muted mt-1 text-center">Sign in to the admin workspace</p>
        </div>
        {state.error && <p className="admin-error">{state.error}</p>}
        <label className="grid gap-1.5 text-sm">
          <span>Email</span>
          <input className="field" name="email" type="email" autoComplete="username" required />
        </label>
        <label className="grid gap-1.5 text-sm">
          <span>Password</span>
          <input className="field" name="password" type="password" autoComplete="current-password" required />
        </label>
        <button type="submit" className="btn btn-ink w-full" disabled={pending}>
          {pending ? "Signing in" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
