export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="gap-20px"> {children}
    </div>
       
  );
}