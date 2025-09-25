import React from "react";
import { CommentItem } from "./CommentItem";
import type { Comment } from "../../types/post";

interface CommentsListProps {
  comments: Comment[];
  isLoading: boolean;
}

export const CommentsList: React.FC<CommentsListProps> = ({
  comments,
  isLoading,
}) => {
  if (isLoading) {
    return (
      <div className="space-y-3 mb-4">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-start gap-3 animate-pulse">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0"></div>
            <div className="flex-1">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-3 bg-gray-200 rounded w-16"></div>
                  <div className="h-3 bg-gray-200 rounded w-12"></div>
                </div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (comments.length === 0) {
    return (
      <div className="text-center text-gray-500 text-sm py-4">
        No comments yet. Be the first to comment!
      </div>
    );
  }

  return (
    <div className="space-y-3 mb-4">
      {comments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} />
      ))}
    </div>
  );
};
