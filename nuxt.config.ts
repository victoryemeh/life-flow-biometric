import { defineNuxtConfig } from "nuxt/config";

export default defineNuxtConfig({
  ssr: false,

  postcss: {
    plugins: {
      "postcss-import": {},
      "tailwindcss/nesting": {},
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.VITE_BASE_URL,
      googleClientId: process.env.NUXT_PUBLIC_GOOGLE_CLIENT_ID,
      paystackPublicKey: process.env.NUXT_PUBLIC_PAYSTACK_PUBLIC_KEY,
    },
  },

  app: {
    head: {
      title: 'LifeFlow - Biometric Blood Bank System',
      htmlAttrs: { lang: "en" },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "format-detection", content: "telephone=no" },

        // ✅ SEO meta
        {
          name: "description",
          content:
            "LifeFlow is a secure biometric blood bank system using fingerprint authentication to prevent identity fraud and ensure safe blood donation. Track donations, manage eligibility, and save lives.",
        },
        {
          name: "keywords",
          content:
            "blood bank, blood donation, biometric authentication, fingerprint system, donor management, healthcare technology, blood donor tracking, medical biometrics, donation eligibility, LifeFlow",
        },
        { name: "author", content: "LifeFlow" },
        { name: "robots", content: "index, follow" },

        // ✅ Open Graph (for social previews)
        { property: "og:title", content: "LifeFlow — Biometric Blood Bank System" },
        {
          property: "og:description",
          content:
            "Secure blood donation platform using biometric fingerprint authentication. Track your donations, check eligibility, and help save lives with LifeFlow's advanced donor management system.",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://lifeflow.com" }, // Replace with your actual domain
        { property: "og:image", content: "https://lifeflow.com/og-image.jpg" }, // Replace with your actual image
        { property: "og:site_name", content: "LifeFlow" },
        { property: "og:locale", content: "en_US" },

        // ✅ Twitter meta
        { name: "twitter:card", content: "summary_large_image" },
        { property: "twitter:url", content: "https://lifeflow.com" }, // Replace with your actual domain
        { name: "twitter:title", content: "LifeFlow — Biometric Blood Bank System" },
        {
          name: "twitter:description",
          content:
            "Secure blood donation with biometric authentication. Track donations, manage eligibility, and save lives with LifeFlow's advanced fingerprint-based donor system.",
        },
        { name: "twitter:image", content: "https://lifeflow.com/og-image.jpg" }, // Replace with your actual image

        // ✅ Additional SEO tags
        { name: "theme-color", content: "#dc2626" }, // Red-600 from your color scheme
        { name: "application-name", content: "LifeFlow" },
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "canonical", href: "https://lifeflow.com" }, // Replace with your actual domain
        { rel: "shortcut icon", href: "/favicon.ico", type: "image/x-icon" },
        { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
        { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon-96x96.png" },
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "manifest", href: "/site.webmanifest" }
      ],

      script: [
        {
          src: "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js",
          type: "text/javascript",
        },
      ],
    },
  },

  build: {
    transpile: ["lucide-vue-next"],
  },

  css: ['/assets/css/font/stylesheet.css', "/assets/css/main.css"],

  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxtjs/google-fonts",
    "@nuxtjs/robots",
  ],

  googleFonts: {
    families: {
      "Inter": [400, 500, 600, 700],
      "Poppins": [400, 500, 600, 700],
    },
    display: "swap",
    preload: true,
  },

  // ✅ Robots configuration
  robots: {
    UserAgent: '*',
    Allow: '/',
    Sitemap: 'https://lifeflow.com/sitemap.xml' // Replace with your actual domain
  },

  compatibilityDate: "2026-01-13"
});