"use client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { MdDelete } from "react-icons/md";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit2 } from "lucide-react";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";
import type { Article } from "@/generated/prisma";
import { Spinner } from "@/components/ui/spinner";
import { useTransition } from "react";
import { DeleteArticle } from "../../../actions/Delete-article";

type RecentArticlesProps = {
  articles: (Article & { comments?: { id: string }[] })[];
};

const RecentArticles = ({ articles }: RecentArticlesProps) => {
  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Recent Articles</CardTitle>
          <Link href={"/articles"}>
            <Button
              className="text-muted-foreground"
              size={"sm"}
              variant={"ghost"}
            >
              View All <FaArrowRightLong />
            </Button>
          </Link>
        </div>
      </CardHeader>
      {!articles.length ? (
        <CardContent>no article found</CardContent>
      ) : (
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Comments</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {articles.map((article) => (
                <TableRow key={article.id}>
                  <TableCell>{article.title}</TableCell>
                  <TableCell>
                    <Badge
                      variant={"secondary"}
                      className="bg-green-100 text-green-600"
                    >
                      Published
                    </Badge>
                  </TableCell>
                  <TableCell>{article.comments?.length ?? 0}</TableCell>
                  <TableCell>{article.createdAt.toDateString()}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Link href={`/dashboard/articles/${article.id}/edit`}>
                        <Button variant={"outline"} size={"sm"}>
                          <Edit2 />
                        </Button>
                      </Link>
                      <DeleteButton articleId={article.id} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      )}
    </Card>
  );
};
export default RecentArticles;

type DeleteButtonProps = {
  articleId: string;
};

const DeleteButton: React.FC<DeleteButtonProps> = ({ articleId }) => {
  const [ispending, startTransition] = useTransition();
  return (
    <form
      action={() => {
        startTransition(async () => {
          await DeleteArticle(articleId);
        });
      }}
    >
      <Button
        variant={"outline"}
        disabled={ispending}
        size={"sm"}
        type="submit"
      >
        {ispending ? <Spinner /> : <MdDelete />}
      </Button>
    </form>
  );
};
