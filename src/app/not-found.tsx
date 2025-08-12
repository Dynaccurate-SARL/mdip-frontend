"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileQuestion } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function NotFound() {
  // Use state to control when client-side rendering should happen
  const [isMounted, setIsMounted] = useState(false);

  // Only render client-side content after component mounts
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // If not mounted yet, render a simpler version that matches server output
  if (!isMounted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center bg-gradient-to-b from-background to-secondary/20">
        <div className="relative z-10 space-y-8 max-w-md bg-background/80 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-border/50">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl"></div>
            <FileQuestion className="h-24 w-24 text-primary mx-auto relative" />
          </div>
          <div className="space-y-3">
            <h1 className="text-6xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-primary-foreground bg-clip-text text-transparent">
              404
            </h1>
            <h2 className="text-2xl font-bold tracking-tight">
              Page Not Found
            </h2>
          </div>
          <p className="text-muted-foreground">
            Sorry, we couldn't find the page you are looking for. It might have
            been moved, deleted, or perhaps it never existed.
          </p>
          <div className="pt-4">
            <Button
              asChild
              size="lg"
              className="rounded-full px-6 shadow-md hover:shadow-lg transition-all"
            >
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Client-side animated version
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center bg-gradient-to-b from-background to-secondary/20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 space-y-8 max-w-md bg-background/80 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-border/50"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl"></div>
          <FileQuestion className="h-24 w-24 text-primary mx-auto relative" />
        </motion.div>

        <div className="space-y-3">
          <h1 className="text-6xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-primary-foreground bg-clip-text text-transparent">
            404
          </h1>
          <h2 className="text-2xl font-bold tracking-tight">Page Not Found</h2>
        </div>

        <p className="text-muted-foreground">
          Sorry, we couldn't find the page you are looking for. It might have
          been moved, deleted, or perhaps it never existed.
        </p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="pt-4"
        >
          <Button
            asChild
            size="lg"
            className="rounded-full px-6 shadow-md hover:shadow-lg transition-all"
          >
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home Page
            </Link>
          </Button>
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 overflow-hidden -z-10">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.3, 0.8, 0.3],
              y: [0, -20, 0],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              delay: Math.random() * 5,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
            }}
            className="absolute rounded-full bg-red-500/20"
            style={{
              width: `${Math.random() * 10 + 5}rem`,
              height: `${Math.random() * 10 + 5}rem`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
