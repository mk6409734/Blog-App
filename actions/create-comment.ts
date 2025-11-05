"use server";
import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const createCommentSchema = z.object({
  body: z.string().min(1, "Comment must be at least 1 characters long"),
});

type CreateCommentFormState = {
  errors: {
    body?: string[];
    formError?: string[];
  };
};

export const createComment = async (
  articleId: string,
  prevState: CreateCommentFormState,
  formData: FormData
): Promise<CreateCommentFormState> => {
  const result = createCommentSchema.safeParse({
    body: formData.get("body"),
  });

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
    };
  }

  const { userId } = await auth();

  if (!userId) {
    return {
      errors: {
        formError: ["You have to login first"],
      },
    };
  }

  const exisitingUser = await prisma.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!exisitingUser) {
    return {
      errors: {
        formError: ["User not found. Please register before adding comment"],
      },
    };
  }

  try {
    await prisma.comment.create({
      data: {
        body: result.data.body,
        authorId: exisitingUser.id,
        articleId,
      },
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return {
        errors: {
          formError: [error.message],
        },
      };
    } else {
      return {
        errors: {
          formError: ["Error occured while adding comment"],
        },
      };
    }
  }

  revalidatePath(`/articles/${articleId}`);
  return { errors: {} };
};
