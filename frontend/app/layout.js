export const metadata = {
  title: 'Full Stack Notes App',
  description: 'Notes app with Next.js frontend and Node.js backend',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
