"use client";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import { FormEvent, startTransition, useActionState, useState } from "react";
import { Button } from "../ui/button";
import "./article.css";
import { createArticle } from "../../../actions/create-article";
import type { Article } from "@/generated/prisma";
import Image from "next/image";
import { EditArticle } from "../../../actions/Edit-article";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

type EditArticleProps = {
  article: Article;
};
const EditArticlePage: React.FC<EditArticleProps> = ({ article }) => {
  const [content, setContent] = useState(article.content);
  const [category, setCategory] = useState(""); // ✅ new state
  const [formState, action, isPending] = useActionState(EditArticle.bind(null, article.id), {
    errors: {},
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("content", content);
    formData.append("category", category); // ✅ append category manually

    startTransition(() => {
      action(formData);
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>Create Articles Page</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Input
                className="focus-visible:ring-1"
                type="text"
                name="title"
                defaultValue={article.title}
                placeholder="Enter article title"
              />
              {formState.errors.title?.[0] && (
                <span className="text-red-600 text-sm">
                  {formState.errors.title[0]}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <Label>Category</Label>
              <Select
                onValueChange={(value) => setCategory(value)}
                defaultValue={article.category}
              >
                <SelectTrigger className="w-full focus-visible:ring-1">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="programming">Programming</SelectItem>
                  <SelectItem value="web development">
                    Web Development
                  </SelectItem>
                </SelectContent>
              </Select>
              {formState.errors.category?.[0] && (
                <span className="text-red-600 text-sm">
                  {formState.errors.category[0]}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="featuredimage">Featured Image</Label>
              <Input
                type="file"
                id="featuredimage"
                name="featuredimage"
                accept="image/*" 
              />
              <div className="mb-4">
                {article.featuredImage && (
                  <img
                    src={article.featuredImage}
                    alt="featured-image"
                    className="w-48 h-32 object-cover rounded-md"
                  />
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Content</Label>
              <ReactQuill
                theme="snow"
                value={content}
                onChange={setContent}
                
              />
              {formState.errors.content?.[0] && (
                <span className="text-red-600 text-sm">
                  {formState.errors.content[0]}
                </span>
              )}
            </div>

            <div className="flex justify-end gap-4 space-y-1">
              <Button variant={"outline"}>Cancel</Button>
              <Button type="submit" className="btn-grad" disabled={isPending}>
                {isPending ? "Loading..." : "Edit Article"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default EditArticlePage;
