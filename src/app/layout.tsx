import type { Metadata, Viewport } from "next";
import { Archivo, Federo } from "next/font/google";
import { Navigation } from "@/components/ui/Navigation";
import "@/styles/globals.css";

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
  { label: "Experiência", href: "/#experience" },
  { label: "Projetos", href: "/#projects" },
  { label: "Stacks", href: "/#stack" },
  { label: "Contato", href: "/#contact" },
];

export const metadata: Metadata = {
  title: "Arthur Paganoti · Fractured",
  description:
    "Portfólio de Arthur Paganoti, desenvolvedor backend com Java, Spring Boot e microsserviços.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#f2f2f0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${federo.variable} ${archivo.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="mx-auto flex min-h-dvh w-full max-w-page flex-col gap-gutter safe-gutter">
        <header className="flex justify-end">
          <Navigation label="Principal" items={navigationItems} />
        </header>
        {children}
      </body>
    </html>
  );
}
