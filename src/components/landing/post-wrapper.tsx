export default function PostWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-center">
      <div className="w-full lg:w-2/3 border px-4 pt-4 pb-24 rounded-lg shadow-md bg-white/85">
        {children}
      </div>
    </div>
  );
}
