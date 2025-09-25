import { Heart, MessageCircle } from "lucide-react";

interface PostActionsProps {
  likeCount: number;
  commentCount: number;
  isLiking: boolean;
  showComments: boolean;
  userHasLiked: boolean;
  onLike: () => void;
  onToggleComments: () => void;
}

export const PostActions: React.FC<PostActionsProps> = ({
  likeCount,
  commentCount,
  userHasLiked, // Destructure it
  isLiking,
  showComments,
  onLike,
  onToggleComments,
}) => (
  <div className="flex items-center gap-6 py-2 border-t border-gray-100">
    <button
      onClick={onLike}
      disabled={isLiking}
      className={`flex items-center gap-2 transition-colors ${
        userHasLiked ? "text-red-500" : "text-gray-600"
      } ${isLiking ? "opacity-50 cursor-not-allowed" : "hover:text-red-500"}`}
    >
      <Heart
        size={20}
        fill={userHasLiked ? "currentColor" : "none"} // Fill heart if liked
      />
      <span className="text-sm font-medium">{likeCount}</span>
    </button>

    <button
      onClick={onToggleComments}
      className={`flex items-center gap-2 transition-colors ${
        showComments ? "text-gray-900" : "text-gray-600 hover:text-gray-900"
      }`}
    >
      <MessageCircle size={20} />
      <span className="text-sm font-medium">{commentCount}</span>
    </button>
  </div>
);
