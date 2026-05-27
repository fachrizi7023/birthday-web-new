import "./globals.css";

export const metadata = {
  title: "For Fizhah",
  description: "Cinematic Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}