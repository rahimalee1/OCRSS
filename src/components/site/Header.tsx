"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import Mark from "@/components/brand/Mark";
import Icon from "@/components/ui/Icon";
import SheetButton from "@/components/ui/SheetButton";
import { NAV } from "@/content/nav";
import { ORG_NAME } from "@/lib/site";
import { mailTo, phoneToTel, type SiteContactConfig } from "@/app/lib/site-contact";

/** The client's uploaded logo when there is one, otherwise the emblem drawn from it. */
function Brand({ logo }: { logo: string }) {
  return (
    <Link href="/" className="plate group lg:[--plate-l:-0.9rem] lg:[--plate-r:-1.2rem] flex min-w-0 items-center gap-3" aria-label={`${ORG_NAME}, home`}>
      {logo.startsWith("http") ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo.replace("/image/upload/", "/image/upload/f_auto,q_auto,c_limit,h_160/")} alt="" className="h-12 w-auto max-w-32 object-contain" />
      ) : (
        <Mark className="h-9 w-auto shrink-0 transition-transform duration-500 ease-gather group-hover:-translate-y-0.5 group-hover:scale-105 sm:h-11" />
      )}
      <span className="display text-[1.02rem] leading-[0.98] tracking-[-0.015em] sm:text-[1.14rem]">
        Oromo Cultural Resettlement
        <br />
        Services Society
      </span>
    </Link>
  );
}

export default function Header({ contact, logo }: { contact: SiteContactConfig; logo: string }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    if (sentinel.current) io.observe(sentinel.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => menu.current?.close(), [pathname]);

  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? ("page" as const) : undefined);
  const account = session?.user ? { href: "/profile", label: "Profile" } : { href: "/login", label: "Sign in" };
  const leave = () => signOut({ callbackUrl: "/?signed_out=1" });

  return (
    <>
      <div ref={sentinel} className="absolute top-0 h-3 w-px" aria-hidden="true" />
      <header className="site-header" data-scrolled={scrolled}>
        <div className="wrap flex h-[var(--nav-h)] items-center justify-between gap-4">
          <Brand logo={logo} />
          <div className="plate flex items-center [--plate-l:-0.3rem] [--plate-r:-0.4rem] lg:[--plate-l:-1.5rem]">
          <nav aria-label="Main" className="mr-5 hidden items-center gap-7 lg:flex xl:mr-7 xl:gap-8">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} aria-current={current(item.href)} className="arc font-semibold">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href={account.href} aria-current={current(account.href)} aria-label={account.label} title={account.label} className="hidden h-11 min-w-11 items-center justify-center gap-2 rounded-full px-2.5 font-semibold transition-colors hover:bg-ground-2 sm:flex">
              <Icon name="user" /><span className="hidden xl:inline">{account.label}</span>
            </Link>
            {session?.user && (
              <button type="button" onClick={leave} aria-label="Sign out" title="Sign out" className="hidden size-11 place-items-center rounded-full transition-colors hover:bg-ground-2 sm:grid">
                <Icon name="logout" />
              </button>
            )}
            <SheetButton sheet="donate" className="btn btn-give btn-sm">Donate</SheetButton>
            <button type="button" onClick={() => menu.current?.showModal()} aria-label="Open menu" aria-haspopup="dialog" className="grid size-11 place-items-center rounded-full lg:hidden">
              <Icon name="menu" size={26} />
            </button>
          </div>
          </div>
        </div>
      </header>

      <dialog ref={menu} aria-label="Menu" className="on-shade m-0 h-dvh max-h-none w-screen max-w-none overflow-auto bg-shade p-0 text-ground open:animate-[gather-up_0.45s_var(--ease-gather)]">
        <div className="wrap flex min-h-full flex-col pb-10">
          <div className="flex h-[var(--nav-h)] items-center justify-between">
            <Mark onShade className="h-9" />
            <button type="button" onClick={() => menu.current?.close()} aria-label="Close menu" className="-mr-2 grid size-11 place-items-center rounded-full">
              <Icon name="close" size={26} />
            </button>
          </div>
          <nav aria-label="Menu" className="mt-6">
            <ul>
              {[{ label: "Home", href: "/" }, ...NAV].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={item.href === "/" ? (pathname === "/" ? "page" : undefined) : current(item.href)}
                    onClick={() => menu.current?.close()}
                    className="arc display py-2 text-[clamp(2.6rem,12vw,4rem)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto flex flex-col items-start gap-3 pt-10">
            <Link href={account.href} className="text-link" onClick={() => menu.current?.close()}>{account.label}</Link>
            {session?.user && <button type="button" onClick={leave} className="text-link">Sign out</button>}
            <a href={phoneToTel(contact.phone)} className="text-link">{contact.phone}</a>
            <a href={mailTo(contact.email)} className="text-link">{contact.email}</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
