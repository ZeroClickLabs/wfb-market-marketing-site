"use client";

import { useActionState } from "react";
import { Button, Notice, TextField } from "@/components/wfb";
import { requestLogin, verifyCode, type LoginState } from "./actions";
import type { PortalCopy } from "@/content/copy/portal";
import { fill } from "@/sanity/fields";

export function LoginForm({ next, error, email, t }: { next: string; error?: string; email?: string; t: PortalCopy["login"] }) {
  const [state, send, sending] = useActionState(requestLogin, { step: "email", next, error, email } as LoginState);
  const [codeState, verify, verifying] = useActionState(verifyCode, { step: "code" } as LoginState);

  if (state.step === "code") {
    return (
      <div className="grid gap-5">
        <Notice tone="success" title={t.checkEmail}>{state.message}</Notice>
        <form action={verify} className="grid gap-4" aria-label="Enter your login code" noValidate>
          <input type="hidden" name="email" value={state.email} />
          <input type="hidden" name="next" value={state.next} />
          <TextField
            name="code"
            label={t.codeLabel}
            hint={fill(t.codeHint, { email: state.email })}
            inputMode="numeric"
            autoComplete="one-time-code"
            error={codeState.error}
          />
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" type="submit" disabled={verifying}>{verifying ? t.checking : t.logIn}</Button>
            <a className="brand-link font-sans text-[15px] font-bold" href={`/login?next=${encodeURIComponent(next)}`}>{t.differentEmail}</a>
          </div>
        </form>
      </div>
    );
  }

  return (
    <form action={send} className="grid gap-4" aria-label="Log in to the vendor portal" noValidate>
      <input type="hidden" name="next" value={state.next ?? next} />
      <TextField
        name="email"
        type="email"
        label={t.emailLabel}
        hint={t.emailHint}
        autoComplete="email"
        defaultValue={state.email}
        error={state.error}
        required
      />
      <div><Button variant="primary" type="submit" disabled={sending}>{sending ? t.sending : t.sendButton}</Button></div>
    </form>
  );
}
