"use client";
import Image from "next/image";
import dermot from "@assets/blog/dermot.jpg";

interface PostThumb {
  img: React.ReactNode;
	date: string;
	title: string;
	description: string;
}

export default function PostThumb({ img, date, title, description }: PostThumb) {


  return (
    <div className="border rounded-md shadow-md overflow-hidden bg-white">

			<div className="w-full h-[200px] overflow-hidden rounded-t-md relative">
				{img}
			</div>

      <div className="w-full flex flex-row items-center gap-x-4 p-4">
        <Image
         src={dermot}
         alt="Dermot Doyle"
         className="rounded-full h-15 w-15"
        />
        <div className="flex flex-col">
          <div className="text-xs font-semibold">Dermot Doyle</div>
					<div className="text-xs">{date}</div>
        </div>
      </div>

			<div className="w-full font-semibold text-md px-4 pb-4">
				{title.length > 100 ? `${title.slice(0, 100)}...` : title}
			</div>

			<div className="w-fulltext-md px-4 pb-4">
				{description}
			</div>

    </div>
  );
}
