import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { LogIn, LogOut, Menu, Moon, Sun, User, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/Button";
import { useThemeToggle } from "@/hooks/useThemeToggle";
import { useAuth } from "@/modules/auth/context";
import { cn } from "@/lib/cn";

const NAV_ITEMS = [
  { href: "/ask", label: "Ask a Question", requiresAuth: false },
  { href: "/my-dhikr", label: "My Dhikr", requiresAuth: true },
  { href: "/settings", label: "Settings", requiresAuth: false },
];

const ThemeButton = () => {
  const { mounted, isDark, toggle } = useThemeToggle();

  // Same footprint before mount, so the header does not shift.
  if (!mounted) return <span className="h-11 w-11" aria-hidden />;

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  );
};

const Header = () => {
  const { pathname } = useRouter();
  const { user, isAuthenticated, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => setIsMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const items = NAV_ITEMS.filter((item) => !item.requiresAuth || isAuthenticated);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const userLabel = user?.name || user?.email;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3 rounded-lg">
          <img src="/logo.svg" alt="" width={36} height={36} />
          <span className="font-heading text-xl font-bold text-fg">AhlDhikr Hub</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive(item.href) ? "bg-fg/5 text-fg" : "text-fg-muted hover:text-fg"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeButton />
          <div className="hidden items-center gap-2 md:flex">
            {isAuthenticated ? (
              <>
                <span className="flex max-w-40 items-center gap-2 text-sm text-fg-muted">
                  <User className="h-4 w-4 shrink-0" aria-hidden />
                  <span className="truncate">{userLabel}</span>
                </span>
                <Button variant="ghost" size="sm" onClick={logout}>
                  <LogOut className="h-4 w-4" aria-hidden />
                  Logout
                </Button>
              </>
            ) : (
              <Link href="/auth" className={buttonVariants({ variant: "accent", size: "sm" })}>
                Login
              </Link>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!isMenuOpen}
        className="border-t border-line bg-canvas px-4 py-3 md:hidden"
      >
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(item.href) ? "page" : undefined}
            className={cn(
              "block rounded-lg px-3 py-3 font-medium",
              isActive(item.href) ? "bg-fg/5 text-fg" : "text-fg-muted"
            )}
          >
            {item.label}
          </Link>
        ))}
        <div className="mt-2 border-t border-line pt-3">
          {isAuthenticated ? (
            <>
              <p className="truncate px-3 pb-2 text-sm text-fg-muted">{userLabel}</p>
              <Button variant="secondary" className="w-full" onClick={logout}>
                <LogOut className="h-4 w-4" aria-hidden />
                Logout
              </Button>
            </>
          ) : (
            <Link href="/auth" className={buttonVariants({ variant: "accent", className: "w-full" })}>
              <LogIn className="h-4 w-4" aria-hidden />
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
