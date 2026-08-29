export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-red">
      <body className="bg-yellow">
        <header className=" w-full bg-red">header</header>
        <main >{children}</main>
        <footer className="bg=green text=red">footer</footer>
      </body>
    </html>
  );
}