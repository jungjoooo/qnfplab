import "./globals.css";
import { chakra, nanum } from "./fonts";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body
        className={`${chakra.variable} ${nanum.variable}`}
        style={{
          fontFamily:
            "var(--font-chakra), var(--font-nanum), system-ui, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
