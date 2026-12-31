import Link from "next/link";
import { useRouter } from "next/router";
import { LogOut, Moon, Sun } from "lucide-react";
import { Button, buttonVariants } from "@/components/Button";
import { useThemeToggle } from "@/hooks/useThemeToggle";
import { useAuth } from "@/modules/auth/context";
import { isActivePath, NAV_ITEMS } from "@/components/layout/navigation";
import { cn } from "@/lib/cn";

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

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3 rounded-lg">
          <img src="/logo.svg" alt="" width={36} height={36} />
          <span className="font-heading text-xl font-bold text-fg">AhlDhikr Hub</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active ? "text-accent-text" : "text-fg-muted hover:text-fg"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeButton />
          {isAuthenticated ? (
            <>
              <span className="hidden max-w-40 truncate text-sm text-fg-muted lg:block">
                {user?.name || user?.email}
              </span>
              <Button variant="ghost" size="sm" onClick={logout}>
                <LogOut className="h-4 w-4" aria-hidden />
                <span className="sr-only sm:not-sr-only">Logout</span>
              </Button>
            </>
          ) : (
            <Link href="/auth" className={buttonVariants({ variant: "accent", size: "sm" })}>
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
