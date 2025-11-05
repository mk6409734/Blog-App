"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const DeleteArticle = async (articleId: string) => {
  await prisma.like.deleteMany({
    where: { articleId },
  });

  await prisma.comment.deleteMany({
    where: { articleId },
  });

  await prisma.article.delete({
    where: { id: articleId },
  });

  revalidatePath("/dashboard");
};
