import type { Comment } from "@/generated/prisma";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

type CommentWithAuthor = Comment & {
  author: {
    name: string;
    email: string;
    imageUrl: string | null;
  };
};

type CommentListProps = {
  comments: CommentWithAuthor[];
};

const CommentList: React.FC<CommentListProps> = ({ comments }) => {
  return (
    <div className="space-y-8">
      {comments.map((comment) => (
        <div key={comment.id} className="flex gap-8">
          <Avatar>
            <AvatarImage src={comment.author.imageUrl ?? "/avatar.jpg"} />
            <AvatarFallback>
              {comment.author.name.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="mb-2">
              <span className="font-medium">{comment.author.name}</span>
              <span className="text-sm ml-4 text-muted-foreground">
                {comment.createdAt.toDateString()}
              </span>
            </div>
            <p>{comment.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
export default CommentList;
