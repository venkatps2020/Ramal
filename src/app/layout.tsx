import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import GlobalTermHelp from "@/components/GlobalTermHelp";
import WelcomeTour, { WelcomeLink } from "@/components/WelcomeTour";

export const metadata: Metadata = {
  title: "Ramal",
  description: "Ramal Astrology prediction tool -- four-figure geomancy question engine.",
};

const DARK_MODE_INIT = `
(function () {
  try {
    var stored = localStorage.getItem('ramal.theme');
    var dark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: DARK_MODE_INIT }} />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <Navbar />
        <GlobalTermHelp />
        <WelcomeTour />
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-5xl px-4 pb-8 pt-2 text-center text-xs text-black/40 dark:text-white/40 print:hidden">
          Ramal Astrology -- rules from the Ramal Shastra notes and the Final Ramal book. Every answer shows its working. Hover over or tap an underlined Ramal word to see what it means. <WelcomeLink />
          <span className="mt-1 block text-[10px] text-black/30 dark:text-white/30">Version {process.env.NEXT_PUBLIC_BUILD_ID}</span>
          <span hidden>{`ramal-build:${(process.env.NEXT_PUBLIC_BUILD_ID ?? "").split("-").pop()}`}</span>
        </footer>
      </body>
    </html>
  );
}
