"use client"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { useEffect, useState } from "react"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function useBreakpoint() {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const updateWidth = () => setWidth(window.innerWidth)
    updateWidth()
    window.addEventListener("resize", updateWidth)
    return () => window.removeEventListener("resize", updateWidth)
  }, [])

  const isSM_640 = width <= 640 
  const isMD_768 = width > 640 && width <= 768 
  const isLG_1024 = width > 768 && width <= 1024
  const isXL = width > 1024 

  return { isSM_640, isMD_768, isLG_1024, isXL }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function clog(...inputs: any[]) {
  const date = new Date()
  const time = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  })
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  process.env.NODE_ENV !== "production" && console.log(`[${time}] `, ...inputs);
}