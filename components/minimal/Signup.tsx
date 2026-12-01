"use client";

import { useActionState, useEffect, useId } from "react";
import { subscribe } from "@/app/actions/newsletter";
import { initialSubscribeState } from "@/lib/newsletter";
import { track } from "@/lib/analytics";

/** The Market Letter sign-up for the minimalist home page. Works before JavaScript loads. */
export function Signup() {
  const id = useId();
  const [state, action, pending] = useActionState(subscribe, initialSubscribeState);
  const done = state.status === "subscribed" || state.status === "confirm";
  const failed = state.status === "error" || state.status === "unavailable";

  useEffect(() => {
    if (done) track("sign_up", { method: "newsletter", form: "market-letter" });
  }, [done]);

  if (done) return <p role="status" className="m-0 text-[20px] leading-[30px]">{state.message}</p>;

  return (
    <form action={action} noValidate aria-busy={pending} className="max-w-[520px]">
      <label htmlFor={id} className="block text-[17px] leading-[26px]">Email address</label>
      <div className="mt-2 flex items-end gap-4 max-phone:flex-col max-phone:items-stretch">
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state.email}
          aria-invalid={failed ? true : undefined}
          aria-describedby={failed ? `${id}-msg` : undefined}
          className="min-h-[52px] w-full min-w-0 flex-1 rounded-none border-0 border-b-2 border-solid border-on-bay bg-transparent px-0 font-[inherit] text-[20px] text-on-bay"
        />
        <button type="submit" disabled={pending} className="min-h-[52px] flex-none cursor-pointer rounded-full border-0 bg-corn px-7 font-[inherit] text-[17px] font-semibold text-on-corn disabled:cursor-wait">
          {pending ? "Signing you up…" : "Sign me up"}
        </button>
      </div>
      <input type="hidden" name="source" value="market-letter" />
      {/* Honeypot for bots: hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {failed ? <p id={`${id}-msg`} role="alert" className="mt-3 mb-0 text-[17px] leading-[26px] font-semibold">{state.message}</p> : null}
    </form>
  );
}
