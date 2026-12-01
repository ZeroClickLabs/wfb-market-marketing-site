import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser, homeFor, safeNext } from "@/lib/auth";
import { PortalFrame } from "@/components/portal/PortalShell";
import { LoginForm } from "./LoginForm";
import { getCopy } from "@/content/cms";

export const metadata: Metadata = { title: "Vendor portal login", robots: { index: false, follow: false } };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  const next = safeNext(typeof params.next === "string" ? params.next : undefined);
  const user = await getCurrentUser();
  // Admins can also be sent on to the Studio.
  const allowed = next.startsWith(homeFor(user?.role ?? "vendor")) || (user?.role === "admin" && next.startsWith("/studio"));
  if (user) redirect(allowed ? next : homeFor(user.role));
  const t = (await getCopy("portalCopy")).login;
  const error = params.error === "link" ? t.linkError : undefined;

  return (
    <PortalFrame>
      <div className="mx-auto w-full max-w-[460px] rounded-lg border-3 border-ink bg-paper p-6 shadow-print max-tablet:p-5">
        <h1 className="mt-0 mb-1 font-display text-[44px] leading-[44px] font-normal uppercase">{t.title}</h1>
        <p className="mt-0 mb-5 font-sans text-[16px] leading-[25px] text-ink-muted">{t.lead}</p>
        <LoginForm t={t} next={next} error={error} email={typeof params.email === "string" ? params.email.slice(0, 200) : undefined} />
      </div>
    </PortalFrame>
  );
}
