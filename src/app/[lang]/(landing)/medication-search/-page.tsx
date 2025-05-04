// "use client"
// import { Button } from "@/components/ui/button";
// import { CollapsibleCard } from "@/components/ui/collapsible-card";
// import { PageTitle } from "@/components/ui/custom-texts";
// import Input from "@/components/ui/label-error-input";
// import Image from "next/image"
// import ireland from "@assets/ireland.png"
// import uk from "@assets/uk.png"
// import { FolderSearch } from "lucide-react";


// export default function MedicationSearch() {

//   const dummyData = [
//     {
//       id: 1,
//       code: "G04BD15",
//       description: "Description for Medication A",
//     },
//     {
//       id: 2,
//       code: "G04BD15",
//       description: "Description for Medication B",
//     },
//     {
//       id: 3,
//       code: "G04BD15",
//       description: "Description for Medication C",
//     },
//     {
//       id: 4,
//       code: "G04BD15",
//       description: "Description for Medication D",
//     },
//     {
//       id: 5,
//       code: "G04BD15",
//       description: "Description for Medication E",
//     },
//     {
//       id: 6,
//       code: "G04BD15",
//       description: "Description for Medication F",
//     },
//   ]

//   const fakeResponse = [
//     {
//       value: "Ireland",
//       label: "Ireland",
//     },
//     {
//       value: "United Kingdom",
//       label: "United Kingdom",
//     },
//   ]

//   const flags = [
//     {
//       value: uk,
//       label: "United Kingdom",
//     },
//     {
//       value: ireland,
//       label: "Ireland",
//     },
//   ]

//   return (
//     <div className="flex w-full justify-center">

//       <div className="w-full max-w-8xl">
//         <PageTitle>Medication Search</PageTitle>

//         <div className="text-xs md:text-sm lg:text-base mb-2">
//           Find international equivalents by searching for a medication below.
//         </div>

//         <div className="flex flex-col gap-y-4">
//           <div className="flex w-2/3 gap-x-2">
//             <Input />
//             <Button size="sm" className="bg-indigo-700 hover:bg-indigo-700/90 text-white h-10">
//               Search
//             </Button>
//           </div>


//           {fakeResponse.length > 0 ? (
//             <div>
//               {fakeResponse.map(country => {
//                 const flag = flags.find(f => f.label === country.label);
//                 return (
//                   <CollapsibleCard
//                     key={country.label} 
//                     data={dummyData}
//                     title={country.label}
//                     flag={        
//                       <Image
//                         width={20}
//                         src={flag?.value || ""}
//                         alt={country.label}
//                         className="w-auto h-auto max-w-full max-h-full object-contain"
//                       />
//                     }
//                     className="w-2/3 mt-2"
//                   />
//                 );
//               })}    
//             </div>
//           ) : (
//             <div className="border border-slate-300 rounded-md w-2/3">
//               <div className="flex flex-col m-4 items-center justify-center">
//                 <FolderSearch size={250} opacity={0.1} strokeWidth={0.5} />
//                 <div className="opacity-50 text-sm -mt-4 mb-2">Start your search too see results here.</div>
//               </div>
//             </div>
//           )}







//         </div>
//       </div>

//     </div>
//   );
// }