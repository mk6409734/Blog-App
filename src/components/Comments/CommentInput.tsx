'use client'

import { useActionState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { createComment } from "../../../actions/create-comment";
import { Spinner } from "../ui/spinner";

type CommentInputProps = {
  articleId: string;
};
const CommentInput: React.FC<CommentInputProps> = ({ articleId }) => {
  const [formState, action, ispending] = useActionState(
    createComment.bind(null, articleId),
    { errors: {} }
  );
  return (
    <form action={action} className="mb-8">
      <div className="flex gap-4">
        <Avatar>
          <AvatarImage src={"/avatar.jpg"}></AvatarImage>
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <Input
            className="focus-visible:ring-1"
            type="text"
            name="body"
            placeholder="Add a comment..."
          />
          {formState.errors.body && (
            <p className="text-red-500 text-sm">{formState.errors.body}</p>
          )}
          <div className="mt-4 flex justify-end">
            <Button type="submit" disabled={ispending}>
              {ispending ? <Spinner /> : "Post Comment"}
            </Button>
          </div>
        </div>
        {formState.errors.formError && (
          <div className="p-2 border border-red-500 bg-red-100">
            {formState.errors.formError}
          </div>
        )}
      </div>
    </form>
  );
};
export default CommentInput;
