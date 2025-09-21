import "./globals.css";

export const metadata = {
  title: "Wellness Resource Review",
  description: "A platform for reviewing wellness resources and therapy modalities",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
