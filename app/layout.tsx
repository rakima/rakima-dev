import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rakima | Software Engineer",
  description: "業務上の問題を整理し、シンプルで使いやすいツールとして実装するソフトウェアエンジニア、Rakimaのポートフォリオ。",
  authors: [{ name: "Rakima" }],
  openGraph: {
    title: "Rakima | Software Engineer",
    description: "面倒な業務を、シンプルなツールに。",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
