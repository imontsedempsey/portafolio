import type { Metadata } from "next";
import { profile, copy } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} · Portafolio`,
  description: `${copy.es.role}. ${copy.es.tagline}`,
  openGraph: {
    title: `${profile.name} · Portafolio`,
    description: copy.es.tagline,
    type: "website",
    locale: "es_CL",
  },
};

// Se ejecuta antes de pintar la página para evitar parpadeos de tema.
const bootScript = `try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('theme');if(t==='light'||t==='dark')d.dataset.theme=t;}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
