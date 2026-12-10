/* eslint-disable @next/next/no-css-tags -- preserve the original CSS cascade during the visual migration. */
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/book-DQ9Up--B.css" />
        <link rel="stylesheet" href="/assets/testimonials-video.css?v=3" />
      </head>
      <body>{children}</body>
    </html>
  );
}
