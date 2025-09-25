import type { Comment } from "../../types/post";
import { getTimeAgo } from "../../utils/dateUtils";
import { Avatar } from "../ui/Avatar";

interface CommentItemProps {
  comment: Comment;
}

export const CommentItem: React.FC<CommentItemProps> = ({ comment }) => (
  <div className="flex items-start gap-3">
    <Avatar name={comment.author_name} size="sm" />
    <div className="flex-1">
      <div className="bg-gray-50 rounded-lg p-3">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-semibold text-sm text-gray-900">
            {comment.author_name}
          </span>
          <span className="text-xs text-gray-500">
            {getTimeAgo(comment.created_at)}
          </span>
        </div>
        <p className="text-sm text-gray-700">{comment.content}</p>
      </div>
    </div>
  </div>
);
