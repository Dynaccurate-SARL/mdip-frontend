import React, { ButtonHTMLAttributes, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type ButtonStyle = {
  primary: string;
  secondary: string;
  success: string;
  warning: string;
  danger: string;
  light: string;
};

const mainButtonStyle =
  "flex items-center justify-center text-white font-medium rounded-lg px-5 py-2.5 text-center disabled:opacity-50 disabled:cursor-not-allowed";

const ButtonStyle: ButtonStyle = {
  primary: twMerge(mainButtonStyle, "bg-blue-500"),
  secondary: twMerge(mainButtonStyle, "bg-sky-600"),
  success: twMerge(mainButtonStyle, "bg-green-400"),
  warning: twMerge(mainButtonStyle, "bg-yellow-400"),
  danger: twMerge(mainButtonStyle, "bg-red-400"),
  light: twMerge(
    mainButtonStyle,
    "text-black bg-slate-100 border-2 border-gray-300"
  ),
};

interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style"> {
  buttonStyle?: keyof typeof ButtonStyle;
  // Add any additional props specific to your Button component
  style?: keyof typeof ButtonStyle;
  icon?: ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  children,
  style = "primary",
  icon,
  className = "",
  ...rest
}) => {
  const defaultClasses = ButtonStyle[style] || "";
  const buttonClassName = twMerge(defaultClasses, className);

  return (
    <button className={buttonClassName} {...rest}>
      {icon}
      {children}
    </button>
  );
};

export default Button;
