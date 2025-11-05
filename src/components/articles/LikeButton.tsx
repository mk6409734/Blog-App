'use client'
import { Bookmark, Share2, ThumbsUp } from "lucide-react";
import { Button } from "../ui/button";
import { useOptimistic, useTransition } from "react";
import { likeDislikeToggle } from "../../../actions/like-dislike";

type Like = {
  id: string;
  userId: string; 
  articleId: string;
  createdAt: Date;
}

type LikeButtonProps = {
  articleId: string;
  likes: Like[];
  isLiked: boolean;
}
const LikeButton: React.FC<LikeButtonProps> = ({articleId, likes, isLiked}) => {
  const [optimisticLike, setOptimisticLike] = useOptimistic(likes.length);
  const [ispending, startTransition] = useTransition();


  const handlelikeDislike = async() => {
    startTransition(async () => {
      setOptimisticLike(isLiked ? optimisticLike - 1 : optimisticLike + 1) // Optimistic UI update
      await likeDislikeToggle(articleId)
    })
  }
  return (
    <div className="flex gap-4 mb-12 border-t pt-8">
      <form action={handlelikeDislike}>
        <Button disabled={ispending} type="submit" variant={"ghost"} className="gap-2">
          <ThumbsUp className="h-5 w-5" />{optimisticLike}
        </Button>
      </form>

      <Button variant={"ghost"} className="gap-2">
        <Bookmark className="h-5 w-5" />
      </Button>
      <Button variant={"ghost"} className="gap-2">
        <Share2 className="h-5 w-5" />
      </Button>
    </div>
  );
};
export default LikeButton;
