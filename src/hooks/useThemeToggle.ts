import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

/**
 * Theme state for toggles. Uses `resolvedTheme`, so it is right when the
 * preference is "system". `isDark` is only meaningful once `mounted` is true.
 */
export const useThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";
  return { mounted, isDark, toggle: () => setTheme(isDark ? "light" : "dark") };
};
