import { useTheme } from "./useTheme";

/**
 * useApexTheme — APEX UI theme hook
 * Wrapper around useTheme with standardized API
 *
 * @returns {{ isDark, toggle, theme }}
 */
export function useApexTheme() {
  const { isDark, toggleTheme, theme } = useTheme();
  return { isDark, toggle: toggleTheme, theme };
}
