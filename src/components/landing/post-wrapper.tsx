export default function PostWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col container gap-y-4 py-8 border rounded-lg shadow-md">
      {children}
    </div>
  );
}
