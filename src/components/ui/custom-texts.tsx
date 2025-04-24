import React from "react";
import { twMerge } from "tailwind-merge";

interface TitleProps {
    children?: string | React.ReactNode;
    className?: string;
}

export function PageTitle({ children, className }: TitleProps) {
    return (
      <h1
        className={twMerge(
          "text-xl md:text-2xl lg:text-2xl text-sky-500 drop-shadow-[1px_1px_0_#007bc1] font-semibold mt-2 mb-4",
          className
        )}
      >
        {children}
      </h1>
    );
  }