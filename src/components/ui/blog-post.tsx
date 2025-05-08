import Image from "next/image";
import { CalendarIcon, Clock } from "lucide-react";
import Link from "next/link";
import { Badge } from "./badge";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";

interface Author {
  name: string;
  description: string;
  avatar: string;
}

export interface BlogPostProps {
  href: string;
  title: string;
  description: string;
  author?: Author;
  date: string;
  readTime: string;
  imageSrc: string;
  category?: string;
}

export function BlogPostPreview({
  href,
  title,
  description,
  author = {
    name: "Dermot Doyle",
    description: "CEO - Dynaccurate",
    avatar: "/assets/avatars/dermot.jpg",
  },
  date,
  readTime,
  imageSrc,
  category,
}: BlogPostProps) {
  return (
    <Link
      href={href}
      className="min-w-72 md:min-w-96 group flex flex-col overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md"
    >
      {/* Header Section */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          {category && (
            <Badge variant="secondary" className="font-medium">
              {category}
            </Badge>
          )}
        </div>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-5 mb-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={author.avatar} alt={author.name} />
            <AvatarFallback>
              {author.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>

          <div className="flex flex-col">
            <span className="font-medium text-gray-900">{author.name}</span>
            <div className="gap-2 text-xs text-gray-500">
              <span>{author.description}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <CalendarIcon size={14} />
                <span>{date}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock size={14} />
                <span>{readTime}</span>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-xl font-semibold my-2 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h2>

        <p className="text-muted-foreground mb-4 line-clamp-3 text-sm flex-1">
          {description}
        </p>
      </div>

      {/* Author and Content Section */}

      {/* Author Section */}
      {/* <div className="flex items-center gap-3 h-2/12 px-5">
        <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-gray-200 shadow-sm">
          <Image
            src={author.image || "/placeholder.svg"}
            alt={author.name}
            width={48}
            height={48}
            className="h-full w-full object-cover rounded-full"
          />
        </div>
        <div className="flex flex-col">
          <span className="font-medium text-gray-900">{author.name}</span>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <CalendarIcon size={14} />
              <span>{date}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>{readTime}</span>
            </div>
          </div>
        </div>
      </div> */}

      {/* Content Section */}
      {/* <div className="h-5/12 px-5">
        <h2 className="text-xl font-bold text-gray-900 line-clamp-3 overflow-hidden text-ellipsis">
          {title}
        </h2>
        <div className="mt-2">
          <span className="font-medium text-gray-800">
            {author.name}, {author.role}, {author.company}
          </span>
          <p className="mt-1 text-gray-600 overflow-hidden text-ellipsis">
            {description}
          </p>
        </div>
      </div> */}
    </Link>
  );
}
