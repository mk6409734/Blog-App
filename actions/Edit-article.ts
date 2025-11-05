"use server";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const createArticleSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100),
  category: z.string().min(3, "Category must be at least 3 characters").max(50),
  content: z.string().min(10, "Content must be at least 10 characters"),
});

type CreateArticleFormState = {
  errors: {
    title?: string[];
    category?: string[];
    featuredImage?: string[];
    content?: string[];
    formErrors?: string[];
  };
};

export const EditArticle = async (
  articleId: string,
  prevState: CreateArticleFormState,
  formData: FormData
): Promise<CreateArticleFormState> => {
  // 🧽 Clean HTML tags from content
  const rawContent = formData.get("content") || "";
  const cleanedContent =
    typeof rawContent === "string"
      ? rawContent.replace(/<[^>]*>?/gm, "").trim() // removes all HTML
      : "";

  const result = createArticleSchema.safeParse({
    title: formData.get("title") || "",
    category: formData.get("category") || "",
    content: cleanedContent, // ✅ use cleaned version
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
        formErrors: ["You have to login first"],
      },
    };
  }

  const existingArticle = await prisma.article.findUnique({
    where: { id: articleId },
  });

  if (!existingArticle) {
    return {
      errors: {
        formErrors: ["Article not found"],
      },
    };
  }

  const exisitingUser = await prisma.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!exisitingUser || existingArticle.authorId !== exisitingUser.id) {
    return {
      errors: {
        formErrors: [
          "User not found. Please register before creating an article",
        ],
      },
    };
  }
  // start editing article
  let imageUrl = existingArticle.featuredImage;
  const imageFile = formData.get("featuredimage") as File | null;
  if (imageFile && imageFile.name !== "undefined") {
    try {
      const arrayBuffer = await imageFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const uploadResponse: UploadApiResponse | undefined = await new Promise(
        (resolve, reject) => {
          const uploadStream = cloudinary.uploader.upload_stream(
            { resource_type: "auto" },
            (error, result) => {
              if (error) {
                reject(error);
              } else {
                resolve(result);
              }
            }
          );
          uploadStream.end(buffer);
        }
      );
      if (uploadResponse?.secure_url) {
        imageUrl = uploadResponse.secure_url;
      } else {
        return {
          errors: {
            featuredImage: ["failed to upload image. Please try again"],
          },
        };
      }
    } catch (error) {
      return {
        errors: {
          formErrors: ["Error uploading image. Please try again"],
        },
      };
    }
  }


  try {
    await prisma.article.update({
      where: { id: articleId },
      data: {
        title: result.data.title,
        category: result.data.category,
        content: result.data.content,
        featuredImage: imageUrl,
      },
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return {
        errors: {
          formErrors: [error.message],
        },
      };
    } else {
      return {
        errors: {
          formErrors: ["Some internal server error occurred"],
        },
      };
    }
  }
  revalidatePath("/dashboard");
  redirect("/dashboard");
};
