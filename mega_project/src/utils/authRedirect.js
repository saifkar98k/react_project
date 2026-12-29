export const getAuthRedirectPath = (from, fallback = "/explore") => {
  const pathname = from?.pathname;

  if (
    typeof pathname !== "string" ||
    !pathname.startsWith("/") ||
    pathname.startsWith("//")
  ) {
    return fallback;
  }

  return `${pathname}${from.search || ""}${from.hash || ""}`;
};
