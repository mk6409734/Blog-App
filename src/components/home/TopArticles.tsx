import { cn } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import TopArticleCard from "./TopArticleCard";

export const TopArticles = async () => {
  const articles = await prisma.article.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      comments: true,
      author: {
        select: {
          name: true,
          email: true,
          imageUrl: true,
        },
      },
    },
  });
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {articles.slice(0, 3).map((article) => (
        <TopArticleCard
          key={article.id}
          id={article.id}
          title={article.title}
          featuredImage={article.featuredImage}
          category={article.category}
          author={{
            name: article.author.name,
            imageUrl: article.author.imageUrl,
          }}
          createdAt={article.createdAt.toISOString()}
        />
      ))}
    </div>
  );
};
