import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: "パラマウントベッド株式会社 | Healthcare Forward",
    description:
      "健康・医療・介護の領域で、先進の技術と優しさから快適なヘルスケア環境を創造します。",
    openGraph: {
      type: "website",
      locale: "ja_JP",
      siteName: "PARAMOUNT BED",
      title: "眠りから、医療・介護の未来を起動する。",
      description: "WELL-BEING for all beings — ヘルスケアの明日を、もっと心地よく。",
      images: [{ url: "/og.png", width: 1735, height: 910, alt: "PARAMOUNT BED Healthcare Forward" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "眠りから、医療・介護の未来を起動する。",
      description: "WELL-BEING for all beings — ヘルスケアの明日を、もっと心地よく。",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
