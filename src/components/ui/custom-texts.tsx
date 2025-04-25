import React from "react";
import { twMerge } from "tailwind-merge";

interface HeaderTitleProps {
  children?: string | React.ReactNode;
  className?: string;
}

export function HeaderTitle({ children, className }: HeaderTitleProps) {
return (
  <h1
    className={twMerge(
      "text-md lg:text-2xl text-sky-500 drop-shadow-none md:drop-shadow-[1px_1px_0_#007bc1] font-semibold mt-2 mb-4",
      className
    )}
  >
    {children}
  </h1>
);
}

interface ParagraphProps {
    children?: string | React.ReactNode;
    className?: string;
}

export function PageTitle({ children, className }: ParagraphProps) {
  return (
    <h1
      className={twMerge(
        "text-xl md:text-2xl lg:text-2xl text-sky-500 font-semibold mt-2 mb-4",
        className
      )}
    >
      {children}
    </h1>
  );
}

interface ParagraphProps {
  children?: string | React.ReactNode;
  className?: string;
}

export function Paragraph({ children, className }: ParagraphProps) {
return (
  <h1
    className={twMerge(
      "text-sm md:text-base text-justify text-gray-700 leading-relaxed",
      className
    )}
  >
    {children}
  </h1>
);
}