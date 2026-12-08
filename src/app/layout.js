
import "../styles/globals.scss";

export const metadata = {
  title: "MMrand | Digital Solutions",
  description:
    "MMrand creates innovative digital experiences, software solutions and modern web applications.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
