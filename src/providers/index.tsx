"use client";
import LocaleContext from "./locale-provider";
import { Dictionary } from "@/locale/dictionary";

export default function ProvidersWrapper({
  dictionary,
  children,
}: {
  dictionary: Dictionary;
  children: React.ReactNode;
}) {
  return (
    <>
      <LocaleContext.Provider value={{ dictionary }}>
        {children}
      </LocaleContext.Provider>
    </>
  );
}
