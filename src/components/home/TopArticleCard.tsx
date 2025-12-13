"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Card } from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUser } from "@clerk/nextjs";
import { toast } from "sonner";
import React from "react";

type ArticleProps = {
  id: string;
  title: string;
  featuredImage: string;
  category: string;
  author: {
    name: string;
    imageUrl?: string | null;
  };
  createdAt: string; // ISO string
};

export default function TopArticleCard({
  id,
  title,
  featuredImage,
  category,
  author,
  createdAt,
}: ArticleProps) {
  const router = useRouter();
  const { isSignedIn } = useUser();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isSignedIn) {
      toast.error("You have to login first");
      return;
    }
    router.push(`/articles/${id}`);
  };

  return (
    <Card className="group relative overflow-hidden transition-all hover:scale-[1.02] border border-gray-200/50 dark:border-white/10 bg-white/50 dark:bg-gray-900/50 backdrop-blur-lg">
      <div className="p-6">
        <a href={`/articles/${id}`} onClick={handleClick}>
          <div className="relative mb-4 h-48 w-full overflow-hidden rounded-xl">
            <Image
              src={featuredImage}
              alt={title}
              fill
              className="object-cover"
            />
          </div>

          <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
            <Avatar className="h-8 w-8">
              <AvatarImage src={(author.imageUrl as string) || undefined} />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <span>{author.name}</span>
          </div>

          <h3 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white ">
            {title}
          </h3>
          <p className="mt-2 text-gray-600 dark:text-gray-300">{category}</p>

          <div className="mt-6 flex items-center justify-between text-sm text-gray-400">
            <span>{new Date(createdAt).toDateString()}</span>
            <span>{12} min to read</span>
          </div>
        </a>
      </div>
    </Card>
  );
}
