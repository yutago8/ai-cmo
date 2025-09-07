import "./globals.css";

export const metadata = {
  title: "AICMO",
  description: "AI Creative Factory MVP",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="compact">
        <main className="main-content">{children}</main>
      </body>
    </html>
  );
}

