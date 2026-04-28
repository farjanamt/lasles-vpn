import "./globals.css";

export const metadata = {
  title: "LaslesVPN",
  description: "LaslesVPN is a modern VPN service",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
