import Image from "next/image"
import { CalendarIcon, Clock } from "lucide-react"

interface Author {
  name: string
  role: string
  company: string
  image: string
}

interface BlogPostPreviewProps {
  title: string
  description: string
  author?: Author
  date: string
  readTime: string
  headerImage: string
}

export default function BlogPostPreview({
  title,
  description,
  author = {
    name: "Dermot Doyle",
    role: "CEO",
    company: "Dynaccurate",
    image: "/assets/blog/dermot.jpg",
  },
  date,
  readTime,
  headerImage,
}: BlogPostPreviewProps) {
  return (
    <div className="max-w-md h-[510px] rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* Header Section */}
      {headerImage && (
        <div className="border-b border-gray-100">
          {headerImage && (
              <Image
                src={headerImage || "/placeholder.svg"}
                alt="Blog header image"
                width={600}
                height={200}
                className="w-full h-[200px] object-cover rounded-t-md"
              />
          )}
        </div>
      )}

      {/* Author and Content Section */}
      <div className="p-5">
        {/* Author Section */}
        <div className="flex items-center gap-3">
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
        </div>

        {/* Content Section */}
        <div className="mt-4">
          <h2 className="text-xl font-bold text-gray-900 line-clamp-3 overflow-hidden text-ellipsis">{title}</h2>
          <div className="mt-2">
            <span className="font-medium text-gray-800">
              {author.name}, {author.role}, {author.company}
            </span>
            <p className="mt-1 text-gray-600 line-clamp-3 overflow-hidden text-ellipsis">{description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
