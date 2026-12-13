export const asset = (relativePath) => {
  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  const cleanPath = String(relativePath || "").replace(/^\/+/, "");
  return `${normalizedBase}${cleanPath}`;
};
