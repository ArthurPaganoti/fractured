import type { Metadata, Viewport } from "next";
import { Archivo, Federo } from "next/font/google";
import { MotionProvider } from "@/animation/MotionProvider";
import { MotionToggle } from "@/components/ui/MotionToggle";
import { Navigation } from "@/components/ui/Navigation";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { siteUrl } from "@/lib/site";
import "@/styles/globals.css";
import { themeScript } from "@/theme/theme-manager";
import { SceneLoader } from "@/webgl/SceneLoader";

const federo = Federo({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-federo",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const navigationItems = [
  { label: "História", href: "/#story" },
  { label: "Experiência", href: "/#experience" },
  { label: "Projetos", href: "/#projects" },
  { label: "Stacks", href: "/#stack" },
  { label: "Contato", href: "/#contact" },
];

const description =
  "Portfólio de Arthur Paganoti, desenvolvedor backend com Java, Spring Boot e microsserviços.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Arthur Paganoti · Fractured",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Arthur Paganoti",
    title: "Arthur Paganoti · Desenvolvedor Backend",
    description,
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f2f0" },
    { media: "(prefers-color-scheme: dark)", color: "#161513" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${federo.variable} ${archivo.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="mx-auto flex min-h-dvh w-full max-w-page flex-col gap-gutter safe-gutter">
        <header className="flex flex-wrap items-start justify-end gap-4">
          <Navigation label="Principal" items={navigationItems} />
          <MotionToggle />
          <ThemeToggle />
        </header>
        {children}
        <MotionProvider />
        <SceneLoader />
      </body>
    </html>
  );
}
