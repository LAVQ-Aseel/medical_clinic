export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[radial-gradient(circle_at_top,_rgba(247,168,196,0.18),_transparent_45%)]">
      {children}
    </div>
  );
}
