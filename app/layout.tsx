import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Acessa Cultura | Cultura merece acesso",
  description: "Conectamos projetos culturais, oportunidades de financiamento e patrocinadores.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
