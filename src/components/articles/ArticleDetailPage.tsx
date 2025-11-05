import type { Article } from "@/generated/prisma";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import LikeButton from "./LikeButton";
import CommentList from "../Comments/CommentList";
import CommentInput from "../Comments/CommentInput";
import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { IoMdArrowBack } from "react-icons/io";
import Link from "next/link";

type ArticleWithAuthor = Article & {
  author?: {
    name?: string | null;
    email?: string | null;
    imageUrl?: string | null;
  } | null;
};

type ArticleDetailPageProps = {
  article: ArticleWithAuthor;
};

const ArticleDetailPage: React.FC<ArticleDetailPageProps> = async ({
  article,
}) => {
  const comments = await prisma.comment.findMany({
    where: { articleId: article.id },
    include: {
      author: {
        select: {
          name: true,
          email: true,
          imageUrl: true,
        },
      },
    },
  });

  const likes = await prisma.like.findMany({
    where: { articleId: article.id },
  });
  const { userId } = await auth();
  const user = await prisma.user.findUnique({
    where: { clerkUserId: userId as string },
  });

  const isLiked: boolean = likes.some((like) => like.userId === user?.id);

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto py-12 px-4 sm:px-6 lg:px-8 overflow-y-auto">
        <article className="mx-auto max-w-3xl">
          <header className="mb-12">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Link href={"/articles"}>
                <IoMdArrowBack />
              </Link>
              <span className="px-3 py-1 text-sm">{article.category}</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">{article.title}</h1>
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src={article.author?.imageUrl || ""} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{article.author?.name}</p>
                <p className="text-sm">
                  {article.createdAt.toDateString()}. 12 min to read
                </p>
              </div>
            </div>
          </header>

          <section
            className="mb-12 max-w-none"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Article action button  */}
          <LikeButton articleId={article.id} likes={likes} isLiked={isLiked} />

          {/* Comment Input  */}
          <CommentInput articleId={article.id} />
          {/* Comment section  */}
          <CommentList comments={comments} />
        </article>
      </main>
    </div>
  );
};
export default ArticleDetailPage;
