"use client";

import { Card, CardContent } from "./ui/card";
import { usePathname } from "next/navigation";
import { Separator } from "./ui/separator";
import Flag from "react-world-flags";

export function Footer() {
  const pathName = usePathname();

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

        {pathName !== "/en/medication-search" && (
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground italic text-justify">
              This service is given for information purposes only. Please do not
              make any changes in your medical routine based on this database.
              All queries regarding your medications should be addressed by a
              medical professional. Also, even if your medication does have a
              pharmacogenomic flag, this does not mean that you are suffering
              from any pharmacogenomic effect. Only a pharmacogenomic test can
              establish if you have such a vulnerability. The database contains
              data for the EU (not including Germany, Greece or Cyprus due as
              these regulators do not provide access to complete datasets), US,
              Canada and the UK.
            </p>
            <p className="text-xs text-muted-foreground italic">
              Please search using the name of your medication as it is on the
              package (i.e. retail name). If you wish to search by active
              substance, you can visit the website of Pillcheck, which provides
              a database of that type.
            </p>
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          <div className="flex items-center justify-center gap-2 w-full md:w-2/6">
            <Flag
              code="EU"
              alt="EU Flag"
              width={80}
              height={40}
              className="h-10 w-auto rounded-xs"
            />
            <p className="text-xs text-muted-foreground">
              Funded by the European Union
            </p>
          </div>
          <div className="w-full md:w-4/6 grid gap-2 text-justify">
            <p className="text-xs text-muted-foreground mt-4 md:mt-0">
              Horizon Europe - Grant Agreement number 101092887
            </p>
            <p className="text-xs text-muted-foreground mt-4 md:mt-0">
              Funded by the European Union via NGI Sargasso. Views and opinions
              expressed are however those of the author(s) only and do not
              necessarily reflect those of the European Union or European
              Union's Horizon Europe research and innovation programme. Neither
              the European Union nor the granting authority can be held
              responsible for them.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
