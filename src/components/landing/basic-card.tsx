import { twMerge } from "tailwind-merge";

interface BasicCardProps {
  children: React.ReactNode;
  bgColor?: string;
  textColor?: string;
  className?: string;
}

export default function BasicCard({ children, bgColor, textColor, className }: BasicCardProps) {
  return (
    <div className={twMerge(`flex flex-col items-center rounded-lg gap-y-4 text-sm md:text-base lg:text-lg border shadow-md p-6 ${bgColor} ${textColor}`, className)}>
      {children}
    </div>
  )
}