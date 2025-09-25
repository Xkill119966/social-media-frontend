import React from "react";
import { Send } from "lucide-react";
import { Avatar } from "../ui/Avatar";


interface CommentFormProps {
    userInitial: string;
    commentText: string;
    isSubmitting: boolean;
    onCommentTextChange: (text: string) => void;
    onSubmit: (e: React.FormEvent) => void;
}

export const CommentForm: React.FC<CommentFormProps> = ({
    userInitial,
    commentText,
    isSubmitting,
    onCommentTextChange,
    onSubmit
}) => (
    <form onSubmit={onSubmit} className="flex items-start gap-3">
        <Avatar name={userInitial} size="sm" />
        <div className="flex-1 flex gap-2">
            <input
                type="text"
                value={commentText}
                onChange={(e) => onCommentTextChange(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 px-4 py-2 border border-gray-200 rounded-full focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none transition-all"
                disabled={isSubmitting}
            />
            <button
                type="submit"
                disabled={!commentText.trim() || isSubmitting}
                className="p-2 bg-gray-900 text-white rounded-full hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
                <Send size={16} />
            </button>
        </div>
    </form>
);