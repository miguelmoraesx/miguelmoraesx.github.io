function resolveSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  return new URL(configuredUrl ?? "https://miguelmoraesx.github.io");
}

export const siteUrl = resolveSiteUrl();
