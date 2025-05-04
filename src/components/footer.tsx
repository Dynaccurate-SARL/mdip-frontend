"use client";

import Image from "next/image";
import { Card, CardContent } from "./ui/card";
import { usePathname } from "next/navigation";
import { clog } from "@/lib/utils";
import { Separator } from "./ui/separator";

export default function Footer() {
  const pathName = usePathname();
  clog(pathName);

  return (
    <footer className="py-8 bg-gray-50 border-t">
      <div className="container grid gap-6">
        {pathName === "/en" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardContent>
                  <p className="text-sm text-muted-foreground text-justify">
                    The NGI Sargasso project accelerates development of
                    human-centric and trustworthy internet solutions that embody
                    openness, inclusivity, and sustainability.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent>
                  <p className="text-sm text-muted-foreground text-justify">
                    Projects cover: Trust, Data sovereignty, Digital identity,
                    Internet architecture & renovation, Decentralized
                    technology, Interoperability & standardization and New
                    internet technology.
                  </p>
                </CardContent>
              </Card>
            </div>

            <Separator />
          </>
        )}

        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center justify-center gap-2 w-full md:w-2/6">
            <Image
              src="/assets/eu-flag.svg"
              alt="EU Flag"
              width={80}
              height={40}
              className="h-10 w-auto"
            />
            <p className="text-xs text-muted-foreground">
              Funded by the European Union
            </p>
          </div>
          <div className="w-4/6 grid gap-2 text-justify">
            <p className="text-xs text-muted-foreground mt-4 md:mt-0">
              Horizon Europe - Grant Agreement number 101092887
            </p>
            <p className="text-xs text-muted-foreground mt-4 md:mt-0">
              Funded by the European Union via NGI Sargasso. Views and opinions
              expressed are however those of the author(s) only and do not
              necessarily reflect those of the European Union or European
              Union&apos;s Horizon Europe research and innovation programme.
              Neither the European Union nor the granting authority can be held
              responsible for them.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
