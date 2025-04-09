import { twMerge } from "tailwind-merge";

interface BasicCardProps {
  children: React.ReactNode;
  bgColor?: string;
  textColor?: string;
  className?: string;
}

export default function BasicCard({ children, bgColor, textColor, className }: BasicCardProps) {
  return (
    <div className={twMerge(`flex flex-col items-center rounded-lg p-4 gap-y-4 ${bgColor} ${textColor}`, className)}>
      {children}
    </div>
  )
}