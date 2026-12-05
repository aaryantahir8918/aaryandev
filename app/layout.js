import "./globals.scss";
import SmoothScrollProvider from "./components/SmoothScrollProvider";

export const metadata = {
  title: "Muhammad Aaryan Tahir",
  description:
    "I am Muhammad Aaryan Tahir, a Computer Engineering student at Drexel University building AI, automation, and computer-vision systems.",
  alternates: {
    canonical: "https://aaryandev.vercel.app",
  },
  openGraph: {
    title: "Muhammad Aaryan Tahir",
    description:
      "I am Muhammad Aaryan Tahir, a Computer Engineering student at Drexel University building AI, automation, and computer-vision systems.",
    url: "https://aaryandev.vercel.app",
    siteName: "Aaryan Tahir",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=general-sans@200,300,400,500,600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
