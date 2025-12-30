import "./globals.css";

export const metadata = {
  title: "Next Shop",
  description: "A simple shopping system skeleton with Next.js + MySQL"
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-Hant">
      <body>
        <div className="container">
          <header className="header">
            <div className="brand">{process.env.NEXT_PUBLIC_APP_NAME ?? "Next Shop"}</div>
            <nav className="nav">
              <a href="/">商品</a>
              <a href="/api/health">Health</a>
            </nav>
          </header>
          <main className="main">{children}</main>
          <footer className="footer">© {new Date().getFullYear()} Next Shop</footer>
        </div>
      </body>
    </html>
  );
}


