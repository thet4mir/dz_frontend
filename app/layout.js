import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Head from 'next/head'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Ухаалаг Даланзадгад хот",
  description: "Хиймэл оюун ухаанд суурилсан ухаалаг туслах.",
   icons: {
    icon: "/logo.png",        // favicon
    shortcut: "/logo.png",    // optional
    apple: "/logo.png",       // for iOS
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div id="fb-root"></div>
        {children}
        <Script id="facebook-sdk" strategy="afterInteractive">
          {`
            if (!window.FB) {
              window.fbAsyncInit = function() {
                FB.init({ xfbml: true, version: 'v21.0' });
              };
              (function(d, s, id) {
                var js, fjs = d.getElementsByTagName(s)[0];
                if (d.getElementById(id)) return;
                js = d.createElement(s); js.id = id;
                js.src = "https://connect.facebook.net/en_US/sdk.js";
                fjs.parentNode.insertBefore(js, fjs);
              }(document, 'script', 'facebook-jssdk'));
            }
          `}
        </Script>
      </body>
    </html>
  );
}
