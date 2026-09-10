import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://ofek-cofman-portfolio.vercel.app";
const title = "Ofek Cofman — AI & Full-Stack Developer";
const description =
  "AI & Full-Stack Developer building and shipping AI-powered products, workflows, and automations end-to-end. LLM agents, Claude/OpenAI APIs, React/Next.js, Node.js. Former Team Lead, Unit 8200.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  icons: {
    icon: "/assets/Profile.jpg",
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Ofek Cofman",
    images: ["/assets/Profile.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/assets/Profile.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          // Runs before paint to avoid a light/dark flash: applies any saved
          // theme choice immediately. No stored choice = system preference,
          // handled by the CSS media query in globals.css.
          dangerouslySetInnerHTML={{
            __html: `try {
              var t = window.localStorage.getItem("theme");
              if (t === "light" || t === "dark") {
                document.documentElement.setAttribute("data-theme", t);
              }
            } catch (e) {}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

