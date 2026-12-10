"use client";

import { ArrowUpRight, Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { EXPATDE_SITE_URL } from "@/shared/config/brand";

import { Button } from "../ui/button";
import { BrandLogo } from "./brand-logo";
import { ThemeToggle } from "./theme-toggle";
import { UserAccountMenu } from "./user-account-menu";

interface RouteProps {
  href: string;
  label: string;
  external?: boolean;
}

export interface NavbarUser {
  email: string;
  name?: string;
  /** Platform admin (JWT user with elevated role). */
  isAdmin?: boolean;
}

interface NavbarClientProps {
  currentUser: NavbarUser | null;
}

const landingRouteList: RouteProps[] = [
  { href: "#templates", label: "Templates" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: `${EXPATDE_SITE_URL}/tools`, label: "Visa Tools", external: true },
];

const publicRouteList: RouteProps[] = [
  { href: "/templates", label: "Templates" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: `${EXPATDE_SITE_URL}/tools`, label: "Visa Tools", external: true },
];

const authenticatedRouteList: RouteProps[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/jobs", label: "Jobs" },
  { href: "/cover-letters", label: "Anschreiben" },
  { href: "/skills", label: "Skills" },
  { href: "/interview", label: "Interview" },
  { href: "/ats-scorer", label: "ATS Scorer" },
];

export function NavbarClient({ currentUser }: NavbarClientProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const pathname = usePathname();
  const isLandingPage = pathname === "/";
  const guestRouteList = isLandingPage ? landingRouteList : publicRouteList;
  const showAccountMenu = Boolean(currentUser && !isLandingPage);
  const showGetStarted = isLandingPage || !currentUser;
  const routeList = isLandingPage
    ? landingRouteList
    : currentUser
      ? [
          ...authenticatedRouteList,
          ...(currentUser.isAdmin
            ? [{ href: "/admin", label: "Admin" } satisfies RouteProps]
            : []),
        ]
      : guestRouteList;

  const isActive = (href: string) =>
    !href.startsWith("http") &&
    !href.startsWith("#") &&
    (pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)));

  return (
    <>
      {/* Tier 1: ExpatDE dark-ink trust strip */}
      <div className="hidden bg-surface-dark text-text-on-dark md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <span className="text-[0.78rem] text-text-on-dark/75">
            German Lebenslauf, DIN 5008 Anschreiben &amp; ATS Career Suite by
            ExpatDE.
          </span>
          <div className="meta-tech flex items-center gap-5 text-[0.68rem] tracking-[0.07em] text-text-on-dark/65">
            <span>DIN 5008</span>
            <span>EU Blue Card &amp; Chancenkarte</span>
            <a
              href={EXPATDE_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-text-on-dark/85 underline decoration-text-on-dark/30 underline-offset-2 transition-colors hover:text-text-on-dark"
            >
              expatde.com
              <ArrowUpRight className="size-3" aria-hidden />
            </a>
          </div>
        </div>
      </div>

      {/* Tier 2: Sticky 64px ExpatDE masthead */}
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <a
            rel="noreferrer noopener"
            href="/"
            aria-label="Go to ExpatDE Career home page"
            title="ExpatDE Career home"
            className="shrink-0"
          >
            <BrandLogo />
          </a>

          {/* Desktop navigation */}
          <nav
            className="hidden items-center gap-5 md:flex lg:gap-7"
            aria-label="Primary"
          >
            {routeList.map((route: RouteProps) =>
              route.external ? (
                <a
                  key={route.label}
                  href={route.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border-b-2 border-transparent pb-0.5 text-[0.78rem] font-semibold uppercase tracking-[0.04em] text-primary transition-colors hover:border-primary"
                >
                  {route.label}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              ) : (
                <a
                  key={route.label}
                  href={route.href}
                  className={cn(
                    "whitespace-nowrap border-b-2 pb-0.5 text-[0.78rem] font-semibold uppercase tracking-[0.04em] transition-colors",
                    isActive(route.href)
                      ? "border-primary text-content-primary"
                      : "border-transparent text-content-tertiary hover:text-content-primary"
                  )}
                >
                  {route.label}
                </a>
              )
            )}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            {showAccountMenu && currentUser ? (
              <UserAccountMenu user={currentUser} />
            ) : null}
            {showGetStarted ? (
              <Button variant="default" size="sm" asChild>
                <a href="/onboarding">Get Started</a>
              </Button>
            ) : null}
          </div>

          {/* Mobile controls */}
          <span className="flex items-center gap-1.5 md:hidden">
            <ThemeToggle />
            {showAccountMenu && currentUser ? (
              <UserAccountMenu user={currentUser} />
            ) : null}
            {showGetStarted ? (
              <Button variant="default" size="sm" asChild>
                <a href="/onboarding">Get Started</a>
              </Button>
            ) : null}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger
                className="rounded-md p-2 text-content-tertiary hover:bg-surface-elevated hover:text-content-primary"
                aria-label="Open navigation menu"
              >
                <Menu className="size-5" onClick={() => setIsOpen(true)} />
              </SheetTrigger>

              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>
                    <BrandLogo />
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-2">
                  {routeList.map(({ href, label, external }: RouteProps) => (
                    <Button
                      key={label}
                      variant="ghost"
                      className="justify-start text-sm font-semibold uppercase tracking-[0.04em]"
                      asChild
                    >
                      <a
                        rel={
                          external
                            ? "noopener noreferrer"
                            : "noreferrer noopener"
                        }
                        target={external ? "_blank" : undefined}
                        href={href}
                        onClick={() => setIsOpen(false)}
                      >
                        {label}
                      </a>
                    </Button>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </span>
        </div>
      </header>
    </>
  );
}
