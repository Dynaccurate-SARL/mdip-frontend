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

  const { isMobile, isTablet, isDesktop } = useBreakpoint()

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
    <div className="relative w-full border shadow-md p-4 rounded-lg">
      <div className="flex items-center justify-between mb-6 max-w-[1200px]">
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
        className={`flex overflow-x-auto w-full ${isDesktop && "max-w-[1200px]"} ${isTablet && "max-w-[700px]"} ${isMobile && "max-w-[300px]"} pb-4 px-4 space-x-4 scrollbar-hide snap-x`}>
        {posts.map((post) => (
          <div key={post.id} className="snap-start flex-none w-[280px] md:w-[320px]">
            <Link href={post.href}>
              <Card className="h-full flex flex-col overflow-hidden">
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
