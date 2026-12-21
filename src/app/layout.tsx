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
  { label: "GitHub", href: "https://github.com/ArthurPaganoti" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arthur-paganoti/" },
];

export const metadata: Metadata = {
  title: "Fractured",
  description: "Portfólio de desenvolvimento",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#f2f2f0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${federo.variable} ${archivo.variable} antialiased`}>
      <body className="mx-auto flex min-h-dvh w-full max-w-page flex-col gap-gutter safe-gutter">
        <header className="flex justify-end">
          <Navigation label="Principal" items={navigationItems} />
        </header>
        {children}
      </body>
    </html>
  );
}
