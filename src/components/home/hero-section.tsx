"use client";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import Image from "next/image";
import { animate, motion } from "motion/react";
import Link from "next/link";
export const HeroSection = () => {
  return (
    <section className="relative min-h-[600px] w-full overflow-hidden bg-linear-to-br from-purple-600  via-indigo-950 to-indigo-950">
      {/* gradiant ovelay  */}
      <div className="absolute inset-0 before:absolute before:left-1/4 before:top-0 before:h-[500px] before:w-[500px] before:rounded-full before:bg-linear-to-r before:from-violet-600/20 before:to-indigo-600/20 before:blur-2xl"></div>

      <div className="container relative mx-auto flex flex-col h-full items-center justify-between px-4 py-24 md:flex-row md:py-32">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1, transition: { duration: 1 } }}
          className="flex-1 space-y-8 text-center md:text-left"
        >
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
            Explore the World Through {""}
            <span className="bg-linear-to-r from-violet-400 bg-clip-text text-transparent">
              Words
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-300 md:text-xl">
            Discover insightfull articles, thought-provoking stories, and expert
            perespectives on technology, lifestyle and innovation
          </p>

          <div className="flex flex-col items-center  gap-4 sm:flex-row md:justify-start">
            <Link href={"/articles"}>
              <Button className="rounded-full bg-black text-white">
                Start Reading
              </Button>
            </Link>
            <Button className="rounded-full bg-white text-black hover:bg-gray-100">
              Explore Topics
            </Button>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-8 text-white md:max-w-md">
            <div className="space-y-2">
              <div className="text-2xl font-bold ">1k+</div>
              <div className="text-sm text-gray-400">Published articles</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold">50+</div>
              <div className="text-sm text-gray-400">Expert Writers</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold">10M</div>
              <div className="text-sm text-gray-400">Monthly Readers</div>
            </div>
          </div>
        </motion.div>
        {/* Image Frame  */}

        <div className="mt-12 flex-1 md:mt-0">
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1, transition: { duration: 1 } }}
            className={cn(
              "relative mx-auto w-74 h-74 rounded-2xl overflow-hidden",
              "bg-linear-to-br from-white/5 to-transparent",
              "border border-primary/20 backdrop-blur-lg",
              "shadow-2xl shadow-indigo-500/10"
            )}
          >
            <Image
              src="/blog.jpg"
              fill={true}
              alt="hero image"
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
