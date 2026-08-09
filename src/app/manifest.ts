import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Miguel Moraes — Portfolio",
    short_name: "Miguel Moraes",
    description: "Software engineering, Android system security, cybersecurity, and artificial intelligence research.",
    start_url: "/",
    display: "standalone",
    background_color: "#f9faf8",
    theme_color: "#216b5d",
    icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
