import { twMerge } from "tailwind-merge";

interface TitleProps {
    children?: string;
    className?: string;
}

export function PageTitle({ children, className }: TitleProps) {
    return (
      <h1
        className={twMerge(
          "text-xl md:text-2xl lg:text-2xl text-indigo-700 font-semibold mt-2 mb-4",
          className
        )}
      >
        {children}
      </h1>
    );
  }