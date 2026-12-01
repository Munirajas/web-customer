export function ActionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="self-stretch p-4 bg-topaz-400 text-text-secondary rounded-tl rounded-tr border-b border-gray-200 inline-flex flex-col justify-start items-start gap-2">
      <div className="w-80 justify-start text-text-primary text-base font-semibold font-['Mulish'] uppercase tracking-widest">
        {children}
      </div>
    </div>
  );
}
