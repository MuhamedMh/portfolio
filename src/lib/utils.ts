export function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

export function getProjectImagePath(slug: string, filename: string) {
  return `/projects/${slug}/${filename}`;
}
