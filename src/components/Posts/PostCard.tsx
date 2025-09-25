import React, { useState } from "react";
import { useAuthStore } from "../../stores/authStore";
import { useToggleLikeMutation } from "../../hooks/usePost";
import type { Post } from "../../types/post";
import { getTimeAgo } from "../../utils/dateUtils";
import { PostHeader } from "./PostHeader";
import { PostContent } from "./PostContent";
import { PostActions } from "./PostActions";
import { CommentsSection } from "../Comments/CommentsSection";

// Main PostCard component
interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const [showComments, setShowComments] = useState(false);
  const { user } = useAuthStore();
  const toggleLikeMutation = useToggleLikeMutation();

  const timeAgo = getTimeAgo(post.created_at);
  const isUserPostAuthor = user ? user.id === post.author_id : false;

  const handleLike = () => {
    if (user) {
      toggleLikeMutation.mutate(post.id);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-4">
      <PostHeader
        authorName={post.author_name}
        timeAgo={timeAgo}
        showMenu={isUserPostAuthor}
      />

      <PostContent
        title={post.title}
        content={post.content}
        image={post.image}
      />

      <PostActions
        likeCount={post.reaction_count}
        commentCount={post.comment_count}
        isLiking={toggleLikeMutation.isPending}
        userHasLiked={post.user_has_liked} // Pass this prop
        showComments={showComments}
        onLike={handleLike}
        onToggleComments={() => setShowComments(!showComments)}
      />

      <CommentsSection postId={post.id} isVisible={showComments} user={user} />
    </div>
  );
};
