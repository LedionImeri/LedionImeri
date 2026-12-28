"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { navigation } from "@/data/site";
import { socials } from "@/data/socials";

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, [onHome]);

  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);
  const isActive = (id: string) => onHome && active === id;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
        scrolled ? "border-line bg-ink/80 backdrop-blur-xl" : "border-transparent"
      }`}
    >
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link href="/" className="display-sm -my-2 py-2 text-lg text-paper" aria-label={`${profile.name}, home`}>
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((n) => (
              <li key={n.id}>
                <a
                  href={href(n.id)}
                  aria-current={isActive(n.id) ? "true" : undefined}
                  className={`relative block px-3.5 py-3 text-[0.95rem] transition-colors hover:text-paper ${
                    isActive(n.id) ? "text-paper" : "text-fog"
                  }`}
                >
                  {n.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3.5 bottom-1.5 h-0.5 origin-left bg-volt transition-transform duration-500 ease-glide ${
                      isActive(n.id) ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={href("contact")}
            className="hidden min-h-11 items-center rounded-[5px] border border-line px-4 text-[0.95rem] font-semibold text-paper transition-colors hover:border-volt hover:bg-volt sm:inline-flex"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={() => menu.current?.showModal()}
            aria-label="Open menu"
            className="-mr-2.5 grid size-11 place-items-center text-paper lg:hidden"
          >
            <Menu aria-hidden="true" className="size-6" />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) menu.current?.close();
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ink text-mist lg:hidden"
      >
        <div className="shell flex h-18 items-center justify-between">
          <span className="display-sm text-lg text-paper">{profile.name}</span>
          <button type="button" onClick={() => menu.current?.close()} aria-label="Close menu" className="-mr-2.5 grid size-11 place-items-center text-paper">
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>
        <nav aria-label="Mobile" className="shell pt-6">
          <ul className="border-t border-line">
            {[...navigation, { id: "contact", label: "Contact" }].map((n) => (
              <li key={n.id} className="border-b border-line">
                <a href={href(n.id)} className="display-sm block py-4 text-[1.6rem] text-paper">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 pt-6">
            {socials.map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-block py-2 text-fog hover:text-paper">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
