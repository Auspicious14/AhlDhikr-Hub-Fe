import Link from "next/link";
import { useRouter } from "next/router";
import { cn } from "@/lib/cn";
import { isActivePath, NAV_ITEMS } from "./navigation";

/** Primary navigation on small screens. */
export const BottomNav = () => {
  const { pathname } = useRouter();

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-4">
        {NAV_ITEMS.map(({ href, shortLabel, icon: Icon }) => {
          const active = isActivePath(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium",
                  active ? "text-accent-text" : "text-fg-muted"
                )}
              >
                <Icon className="h-5 w-5" aria-hidden />
                {shortLabel}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
