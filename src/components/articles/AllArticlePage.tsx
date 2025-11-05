import Image from "next/image";
import { Card } from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Search } from "lucide-react";
import Link from "next/link";
import type { Article } from "@/generated/prisma";

type ArticleWithAuthor = Article & {
  author?: {
    name?: string | null;
    email?: string | null;
    imageUrl?: string | null;
  } | null;
};

type AllArticlePageProps = {
  articles: ArticleWithAuthor[];
};

const AllArticlePage: React.FC<AllArticlePageProps> = ({ articles }) => {
  if (!articles.length) {
    return <NoSearchArticlePage />;
  }
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <Link href={`/articles/${article.id}`}>
          <Card
            key={article.id}
            className="group relative overflow-hidden translate-all hover:shadow-lg"
          >
            <div className="p-6">
              <div className="relative mb-4 h-48 w-full overflow-hidden rounded-xl">
                <Image
                  src={article.featuredImage}
                  alt="blog"
                  fill={true}
                  className="object-cover"
                />
              </div>

              {/* Article content  */}

              <h3 className="text-xl font-semibold">{article.category}</h3>
              <p className="mt-2 lg:text-5xl">{article.title}</p>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={article.author?.imageUrl || ""} />
                    <AvatarFallback>{article.title.slice(0, 3)}</AvatarFallback>
                  </Avatar>

                  <span className="text-sm">{article.author?.name}</span>
                </div>
                <div className="text-sm">
                  {article.createdAt.toDateString()}
                </div>
              </div>
            </div>
          </Card>
        </Link>
      ))}
    </div>
  );
};
export default AllArticlePage;

const NoSearchArticlePage = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="mb-4 rounded-full bg-muted p-4">
        <Search className="h-8 w-8" />
      </div>
      <h3 className="font-bold text-xl">No Result found</h3>
      <p className="mt-2">
        we could not find any articles matching your search. Try a different
        keywords or phrase.
      </p>
    </div>
  );
};
