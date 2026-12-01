export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-grow min-h-[400px] mx-auto w-full content-center justify-center">
      {children}
    </div>
  );
}
