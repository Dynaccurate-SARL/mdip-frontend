import { twMerge } from "tailwind-merge";

interface PageFCProps {
    children?: React.ReactNode;
    className?: string;
}
  
export function PageFC({ children, className }: PageFCProps) {
  return (
    <div
      className={twMerge(
        "flex flex-col gap-y-4 mt-8 p-6 w-full bg-white/85 rounded-lg border shadow-md",
        className
      )}
    >
      {children}
    </div>
  );
}