"use client";
import { Dictionary } from "@/locale/dictionary";
import { createContext } from "react";

type LocaleProviderType = {
  dictionary: Dictionary;
};

const LocaleContext = createContext<LocaleProviderType>(
  {} as LocaleProviderType
);
export default LocaleContext;
