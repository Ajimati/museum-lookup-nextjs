export const metadata = {
  title: "Museum Online Lookup",
  description: "A research page for exploring related portraits and their origins.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
