import type { Metadata } from "next";
import "./globals.css";
import "./estimator.css";
import "./industries.css";
import "./projects.css";
import "./reviews.css";
import "./contact-faq.css";
import "./site-chrome.css";
import "./hero.css";
import "./calculator-section.css";

export const metadata: Metadata = {
  title: "Solar | Solar Solutions for Pakistan",
  description: "Reliable residential and commercial solar solutions. Request a site assessment and a tailored solar proposal.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
