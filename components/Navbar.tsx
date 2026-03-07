"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";

type NavItem = { label: string; href: string };

const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Book Now", href: "#pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "#contact" },
];


function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

/** Small icon toggle: Light <-> Dark */
function ThemeIconToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "inline-flex items-center justify-center rounded-xl p-2 transition",
        "ring-1 ring-black/10 hover:bg-black/5 text-black",
        "dark:ring-white/15 dark:hover:bg-white/10 dark:text-white"
      )}
      aria-label="Toggle theme"
      title={isDark ? "Switch to light" : "Switch to dark"}
    >
      {isDark ? (
        // Moon
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M21 14.5A8.5 8.5 0 0 1 9.5 3a7 7 0 1 0 11.5 11.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        // Sun
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M12 2v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 20v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M4.93 4.93l1.41 1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M17.66 17.66l1.41 1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M2 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M20 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M4.93 19.07l1.41-1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
    </button>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // body lock when drawer open
  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  // close on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      setIsLoggedIn(Boolean(token));
    };

    checkAuth();
    const onStorage = (e: StorageEvent) => {
      if (e.key === "token") {
        checkAuth();
      }
    };
    const onFocus = () => checkAuth();
    const onVisibility = () => checkAuth();

    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [pathname]);

  // close on escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const linkBase =
    "text-[15px] font-semibold tracking-wide transition-colors duration-150";
  const linkIdle = "text-black/70 hover:text-black dark:text-white/80 dark:hover:text-white";
  const linkActive = "text-cyan-700 dark:text-cyan-300";

  return (
    <>
      {/* TOP BAR */}
      <header className="fixed inset-x-0 top-0 z-50">
        {/* glass */}
        <div
          className={cn(
            "border-b border-black/10 dark:border-white/10",
            "bg-white/70 dark:bg-gradient-to-b dark:from-black/55 dark:to-black/25",
            "backdrop-blur-2xl supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-black/35",
            scrolled && "shadow-lg shadow-black/10 dark:shadow-black/25"
          )}
        >
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16">
            {/* Brand */}
            <Link
              href="/"
              className="select-none text-base font-extrabold tracking-wide text-black dark:text-white"
              aria-label="Go to home"
            >
              Airport<span className="text-cyan-600 dark:text-cyan-300">Service</span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-8 md:flex">
              <Link href="/" className={cn(linkBase, pathname === "/" ? linkActive : linkIdle)}>
                Home
              </Link>

              <Link
                href="/about"
                className={cn(linkBase, pathname?.startsWith("/about") ? linkActive : linkIdle)}
              >
                About
              </Link>

              <Link
                href="/#pricing"
                className={cn(linkBase, pathname === "/" ? linkActive : linkIdle)}
              >
                Book Now
              </Link>

              <Link
                href="/#faq"
                className={cn(linkBase, pathname?.startsWith("/#faq") ? linkActive : linkIdle)}
              >
                FAQ
              </Link>

              <Link
                href="/#contact"
                className={cn(linkBase, pathname?.startsWith("/#contact") ? linkActive : linkIdle)}
              >
                Contact Us
              </Link>

              {isLoggedIn ? (
                <Link
                  href="/profile"
                  className={cn(linkBase, pathname?.startsWith("/profile") ? linkActive : linkIdle)}
                >
                  Profile
                </Link>
              ) : null}

              {/* Theme icon */}
              <ThemeIconToggle />

              {/* Optional CTA */}
              <Link
                href="/#pricing"
                className={cn(
                  "ml-1 rounded-xl px-4 py-2 text-sm font-bold",
                  "bg-cyan-600/10 text-cyan-800 ring-1 ring-cyan-700/20 hover:bg-cyan-600/15",
                  "dark:bg-cyan-400/15 dark:text-cyan-200 dark:ring-cyan-300/25 dark:hover:bg-cyan-400/20",
                  "transition"
                )}
              >
                Book
              </Link>
            </nav>

            {/* Right side on mobile: theme + hamburger */}
            <div className="flex items-center gap-2 md:hidden">
              <ThemeIconToggle />

              <button
                type="button"
                className={cn(
                  "inline-flex items-center justify-center rounded-xl p-2 transition",
                  "text-black hover:bg-black/5 ring-1 ring-black/10",
                  "dark:text-white/90 dark:hover:bg-white/10 dark:ring-white/15"
                )}
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu"
                aria-expanded={drawerOpen}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* spacer */}
        <div className="h-14 sm:h-16" />
      </header>

      {/* MOBILE DRAWER */}
      <div
        className={cn(
          "fixed inset-0 z-[60] md:hidden",
          drawerOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!drawerOpen}
      >
        {/* overlay */}
        <div
          className={cn(
            "absolute inset-0 transition-opacity",
            "bg-black/50 dark:bg-black/60 backdrop-blur-sm",
            drawerOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setDrawerOpen(false)}
        />

        {/* drawer panel */}
        <aside
          className={cn(
            "absolute right-0 top-0 h-full w-[86%] max-w-sm",
            "border-l border-black/10 dark:border-white/10",
            "bg-white/85 dark:bg-gradient-to-b dark:from-black/80 dark:to-black/60",
            "backdrop-blur-2xl",
            "shadow-2xl shadow-black/15 dark:shadow-black/45",
            "transition-transform duration-300 ease-out",
            drawerOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between px-4 py-4">
            <span className="text-sm font-extrabold tracking-wide text-black dark:text-white">
              Menu
            </span>

            <button
              className="rounded-xl p-2 transition
                         text-black hover:bg-black/5 ring-1 ring-black/10
                         dark:text-white/90 dark:hover:bg-white/10 dark:ring-white/15"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div className="px-3 pb-6">
            <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-2">
              <MobileLink href="/" label="Home" pathname={pathname} />
              <MobileLink href="/about" label="About" pathname={pathname} />
              <MobileLink href="/#pricing" label="Book Now" pathname={pathname} />

              <MobileLink href="/#faq" label="FAQ" pathname={pathname} />
              <MobileLink href="/#contact" label="Contact Us" pathname={pathname} />
              {isLoggedIn ? (
                <MobileLink href="/profile" label="Profile" pathname={pathname} />
              ) : null}
            </div>

            <Link
              href="/#pricing"
              className={cn(
                "mt-4 flex items-center justify-center rounded-2xl py-3 text-sm font-extrabold transition",
                "bg-cyan-600/10 text-cyan-800 ring-1 ring-cyan-700/20 hover:bg-cyan-600/15",
                "dark:bg-cyan-400/15 dark:text-cyan-200 dark:ring-cyan-300/30 dark:hover:bg-cyan-400/20"
              )}
              onClick={() => setDrawerOpen(false)}
            >
              Book Now
            </Link>

            <p className="mt-4 text-xs text-black/50 dark:text-white/45">
              © {new Date().getFullYear()} Airport Service
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}

function MobileLink({
  href,
  label,
  pathname,
}: {
  href: string;
  label: string;
  pathname: string | null;
}) {
  const active = href === "/" ? pathname === "/" : Boolean(pathname?.startsWith(href));

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold transition",
        active
          ? "bg-black/5 text-cyan-700 dark:bg-white/10 dark:text-cyan-300"
          : "text-black/80 hover:bg-black/5 hover:text-black dark:text-white/85 dark:hover:bg-white/10 dark:hover:text-white"
      )}
    >
      <span>{label}</span>
      <span className="text-black/30 dark:text-white/25">→</span>
    </Link>
  );
}


