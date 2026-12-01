export default function SalesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-grow w-full min-w-0 mx-auto">{children}</div>
  );
}
