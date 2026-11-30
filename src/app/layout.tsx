import type { Metadata } from "next";
import "./globals.css";
import { AmbientAudio } from "@/components/AmbientAudio";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://theweddingaffair.co"),
  title: "The Wedding Affairs | Luxury Wedding Photography & Cinematic Films",
  description:
    "The Wedding Affairs – Luxury wedding photography, cinematic films, and pre-wedding photography based in Ahmedabad, available worldwide. Every love story deserves to be timeless.",
  keywords:
    "luxury wedding photography, cinematic wedding films, wedding photographer Ahmedabad, destination wedding photography, Indian wedding photography, pre-wedding shoot",
  authors: [{ name: "The Wedding Affairs" }],
  creator: "The Wedding Affairs",
  openGraph: {
    title: "The Wedding Affairs | Luxury Wedding Photography & Cinematic Films",
    description:
      "Every Love Story Deserves To Be Timeless. Premium wedding photography and cinematic films from Ahmedabad.",
    url: "https://theweddingaffair.co",
    siteName: "The Wedding Affairs",
    type: "website",
    images: [
      {
        url: "/photos/hero-cover-bw.jpg",
        width: 1200,
        height: 630,
        alt: "The Wedding Affairs - Luxury Wedding Photography",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Wedding Affairs | Luxury Wedding Photography",
    description: "Every Love Story Deserves To Be Timeless.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300;1,9..40,400&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F5F2EB] text-[#191815]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "The Wedding Affairs",
              description:
                "Luxury wedding photography, cinematic films, proposals, and milestone storytelling based in Ahmedabad, Gujarat, available worldwide.",
              url: "https://theweddingaffair.co",
              email: "theweddingaffairr@gmail.com",
              telephone: "+919898609560",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Ahmedabad",
                addressRegion: "Gujarat",
                addressCountry: "IN",
              },
              sameAs: ["https://www.instagram.com/theweddingaffair.co/"],
            }),
          }}
        />
        {children}
        <AmbientAudio />
        <WhatsAppButton />
      </body>
    </html>
  );
}
