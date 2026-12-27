export const asset = (relativePath) => {
  if (relativePath?.startsWith("studio/")) {
    return "https://elsersy-dev.ahmedelsersy101.workers.dev/assets/" + relativePath.slice(7);
  }
  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  const cleanPath = String(relativePath || "").replace(/^\/+/, "");
  return `${normalizedBase}${cleanPath}`;
};

