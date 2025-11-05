import AllArticlePage from "@/components/articles/AllArticlePage";
import ArticleSearchBar from "@/components/articles/ArticleSearchBar";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Spinner } from "@/components/ui/spinner";
import { fetchArticleByQuery } from "@/lib/query/fetch-article-by-query";
import Link from "next/link";
import { Suspense } from "react";
import { IoMdArrowBack } from "react-icons/io";

type SearchPageProps = {
  searchParams: { search?: string; page: string };
};

const ITEMS_PER_PAGE = 3;

const Page = async ({ searchParams }: SearchPageProps) => {
  const searchText = (await searchParams).search || "";
  const currentPage = Number((await searchParams.page)) || 1;

  const skip = (currentPage - 1) * ITEMS_PER_PAGE;
  const take = ITEMS_PER_PAGE;
  const { articles, total } = await fetchArticleByQuery(searchText, skip, take);

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-12 sm:px-6">
        <Link href={"/"}>
          <IoMdArrowBack />
        </Link>
        {/* Header */}
        <div className="mb-12 space-y-6 text-center">
          <h1 className="text-4xl font-bold sm:text-5xl">All Articles</h1>
          <ArticleSearchBar />
        </div>

        {/* Articles */}
        <Suspense fallback={<Spinner />}>
          <AllArticlePage articles={articles} />
        </Suspense>

        {/* Pagination */}
        <div className="mt-12">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                {currentPage === 1 ? (
                  <PaginationPrevious
                    className="pointer-events-none opacity-50 cursor-not-allowed"
                    aria-disabled
                  />
                ) : (
                  <PaginationPrevious
                    href={`?search=${searchText}&page=${currentPage - 1}`}
                  />
                )}
              </PaginationItem>

              {Array.from({ length: totalPages }).map((_, index) => (
                <PaginationItem key={index}>
                  <PaginationLink
                    isActive={currentPage === index + 1}
                    href={`?search=${searchText}&page=${index + 1}`}
                  >
                    {index + 1}
                  </PaginationLink>
                </PaginationItem>
              ))}

              <PaginationItem>
                {currentPage === totalPages ? (
                  <PaginationNext
                    className="pointer-events-none opacity-50 cursor-not-allowed"
                    aria-disabled
                  />
                ) : (
                  <PaginationNext
                    href={`?search=${searchText}&page=${currentPage + 1}`}
                  />
                )}
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </main>
    </div>
  );
};

export default Page;
