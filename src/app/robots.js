
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://craftnest-beta.vercel.app/sitemap.xml",
  };
}
