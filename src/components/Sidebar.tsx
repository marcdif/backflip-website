"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: HomeIcon },
  // Hidden for now; see src/app/_hytale/page.tsx.
  // { href: "/hytale", label: "Hytale", icon: CubeIcon },
  { href: "/minecraft", label: "Minecraft", icon: PickaxeIcon },
  { href: "/fitpad", label: "FitPad", icon: DumbbellIcon },
  { href: "/comictracker", label: "ComicTracker", icon: BookIcon },
  { href: "/time", label: "Time", icon: ClockIcon },
  { href: "/datatransfer", label: "Data Transfer", icon: TransferIcon },
  { href: "/about", label: "About", icon: UserIcon },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile drawer whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Close on Escape and lock background scroll while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-teal-400/15 bg-slate-950/70 px-4 backdrop-blur-md lg:hidden">
        <Brand />
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          className="grid size-10 place-items-center rounded-xl border border-teal-400/30 bg-slate-900/60 text-teal-200 shadow-lg shadow-black/40 transition hover:border-teal-300/60"
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute top-1.5 left-0 h-0.5 w-5 rounded bg-current transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`}
            />
            <span
              className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
            />
          </span>
        </button>
      </header>

      {/* Backdrop for mobile drawer */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      {/* Sidebar / drawer */}
      <aside
        id="site-nav"
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col p-4 transition-transform duration-300 ease-out lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="panel flex h-full flex-col overflow-y-auto bg-gradient-to-b from-slate-900/80 to-slate-900/60 p-5">
          <div className="mb-8 hidden lg:block">
            <Brand />
          </div>
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <Brand />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid size-9 place-items-center rounded-lg border border-teal-400/30 text-teal-200 hover:border-teal-300/60"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav aria-label="Main">
            <ul className="space-y-1.5">
              {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                        active
                          ? "border-teal-300/40 bg-gradient-to-r from-teal-400/15 to-transparent text-white"
                          : "border-transparent text-slate-300 hover:border-teal-400/20 hover:bg-teal-400/5 hover:text-teal-100"
                      }`}
                    >
                      {active && (
                        <span className="absolute top-2 bottom-2 -left-px w-1 rounded-full bg-gradient-to-b from-teal-300 to-cyan-400" />
                      )}
                      <Icon
                        className={`size-5 transition ${active ? "text-teal-300" : "text-slate-500 group-hover:text-teal-300"}`}
                      />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto pt-8">
            <div className="rounded-xl border border-teal-400/15 bg-slate-950/40 p-4 text-center text-xs text-slate-400">
              <p className="inline-flex items-center gap-1.5">
                Made with
                <HeartIcon className="size-4 text-emerald-400" />
                <span className="sr-only">love</span>
                by <span className="font-semibold text-teal-200">Backflip</span>
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function Brand() {
  return (
    <Link href="/" className="group flex items-center gap-3">
      <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-teal-400 to-cyan-600 text-slate-950 shadow-lg shadow-black/40 ring-1 ring-white/20 transition group-hover:-rotate-12">
        <BackflipIcon className="size-5" />
      </span>
      <span className="font-display text-xl font-bold tracking-tight">
        <span className="text-accent">Backflip</span>
      </span>
    </Link>
  );
}

type IconProps = { className?: string };

function BackflipIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 12a8 8 0 1 1-2.34-5.66" />
      <path d="M20 4v4h-4" />
    </svg>
  );
}

function HeartIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.1 5.3 3 1.7-1.9 3.2-3 5.3-3 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

function HomeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
      <path d="M10 21v-6h4v6" />
    </svg>
  );
}

function DumbbellIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 12h8" />
      <rect x="4" y="7" width="4" height="10" rx="1" />
      <rect x="16" y="7" width="4" height="10" rx="1" />
      <path d="M2 10v4M22 10v4" />
    </svg>
  );
}

function BookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z" />
      <path d="M12 6.5v13" />
    </svg>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- used by the hidden Hytale nav item
function CubeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7z" />
      <path d="M3.5 7 12 11.5 20.5 7" />
      <path d="M12 11.5v10" />
    </svg>
  );
}

// Pixel-art pickaxe, traced from the 14x14 grid of thecraftchop.com/files/images/minecraftaxe.svg.
function PickaxeIcon({ className }: IconProps) {
  return (
    <svg viewBox="-1 -1 16 16" className={className} fill="currentColor">
      <path d="M5 1h5v1H5zM9 2h2v1H9zM10 3h2v1h-2zM11 4h2v1h-2zM12 5h1v4h-1zM11 1h1v1h-1zM12 2h1v1h-1zM9 4h1v1H9zM8 5h1v1H8zM7 6h1v1H7zM6 7h1v1H6zM5 8h1v1H5zM4 9h1v1H4zM3 10h1v1H3zM2 11h1v1H2zM1 12h1v1H1zM0 13h1v1H0zM5 0h5v1H5zM4 1h1v1H4zM10 1h1v1h-1zM12 1h1v1h-1zM5 2h4v1H5zM11 2h1v1h-1zM9 3h1v1H9zM12 3h1v1h-1zM8 4h1v1H8zM10 4h1v1h-1zM13 4h1v5h-1zM7 5h1v1H7zM9 5h1v1H9zM11 5h1v4h-1zM6 6h1v1H6zM8 6h1v1H8zM5 7h1v1H5zM7 7h1v1H7zM4 8h1v1H4zM6 8h1v1H6zM3 9h1v1H3zM5 9h1v1H5zM12 9h1v1h-1zM2 10h1v1H2zM4 10h1v1H4zM1 11h1v1H1zM3 11h1v1H3zM0 12h1v1H0zM2 12h1v1H2zM1 13h1v1H1z" />
    </svg>
  );
}

function ClockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function TransferIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 20V4M3 8l4-4 4 4" />
      <path d="M17 4v16M13 16l4 4 4-4" />
    </svg>
  );
}

function UserIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}
