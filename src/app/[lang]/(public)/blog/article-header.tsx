import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Calendar, Clock } from "lucide-react";

interface ArticleCategory {
  name: string;
  href?: string;
  className?: string;
}

interface ArticleHeaderProps {
  children?: React.ReactNode;
  date: string; // May 12, 2025
  readTime: string; // 5 min read
  authorName: string;
  authorNameInitials: string;
  authorAvatar?: string;
  authorDescription: string;
  categories?: ArticleCategory[];
}

export function ArticleHeader(props: ArticleHeaderProps) {
  return (
    <>
      {/* Categories and Published Date */}
      <div className="flex max-md:flex-col items-center mb-6 gap-3 mt-8">
        <div className="flex flex-wrap md:max-w-[60%] gap-3">
          {props.categories?.map((category, index) => (
            <Badge
              key={`${category.name}-${index}`}
              className={cn(
                "bg-sky-100 text-sky-800 hover:bg-sky-200 rounded-full",
                category.className
              )}
            >
              {category.name}
            </Badge>
          ))}
        </div>
        <div className="flex ml-auto mb-auto items-center text-sm text-muted-foreground gap-4">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{props.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{props.readTime}</span>
          </div>
        </div>
      </div>

      {/* Article Title and/or Description */}
      {props.children}

      {/* Article Author */}
      <div className="not-prose flex items-center gap-4 pb-8">
        <Avatar className="h-12 w-12">
          <AvatarImage
            src={props.authorAvatar}
            alt={`${props.authorName} avatar`}
          />
          <AvatarFallback>{props.authorNameInitials}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="font-medium">{props.authorName}</span>
          <span className="text-sm text-muted-foreground">
            {props.authorDescription}
          </span>
        </div>
      </div>
    </>
  );
}
