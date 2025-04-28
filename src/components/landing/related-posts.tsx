"use client"
import { Card, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { useRef } from "react"
import { PageTitle } from "../ui/custom-texts"
import { useBreakpoint } from "@/lib/utils"

interface RelatedPost {
  id: number
  title: string
  likes: number
  image: string
  href: string
}

export default function RelatedPosts({ posts }: { posts: RelatedPost[] }) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const { isSM_640, isMD_768, isLG_1024, isXL } = useBreakpoint()

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -320,
        behavior: "smooth",
      })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 320,
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="relative w-full max-w-7xl border shadow-md p-4 rounded-lg bg-white/85">

      <div className="flex items-center justify-between max-w-7xl">
        <PageTitle>
          Catch up on our latest&nbsp;posts
        </PageTitle>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={scrollLeft}
            aria-label="Scroll left"
            className="rounded-full h-8 w-8"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollRight}
            aria-label="Scroll right"
            className="rounded-full h-8 w-8"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div 
        ref={scrollContainerRef} 
        className={`flex w-full ${isXL && "max-w-[1250px]"} ${isLG_1024 && "max-w-[750px]"} ${isMD_768 && "max-w-[700px]"} ${isSM_640 && "max-w-[300px]"} overflow-x-auto overflow-y-hidden flex-nowrap scrollbar-hide snap-x px-4 py-2`}>
        {posts.map((post) => (
          <div key={post.id} className="snap-start flex-none w-[280px] md:w-[320px]">
            <Link href={post.href}>
              <Card className="mr-4 h-full flex flex-col overflow-hidden">
                <div className="aspect-video relative bg-muted">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="aspect-video object-fill"
                  />
                </div>
                <CardHeader className="pb-2">
                  <h3 className="text-base font-bold line-clamp-2">{post.title}</h3>
                </CardHeader>
                <CardFooter className="pt-2 border-t">
                  <div className="flex items-center text-muted-foreground">
                    <Heart className="w-4 h-4 mr-1 fill-rose-500 text-rose-500" />
                    <span>{post.likes}</span>
                  </div>
                </CardFooter>
              </Card>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
