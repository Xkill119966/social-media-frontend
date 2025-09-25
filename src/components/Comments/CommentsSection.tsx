import React, { useState } from "react";
import { useAddCommentMutation, useCommentsQuery } from "../../hooks/usePost";
import { CommentsList } from "./CommentList";
import { CommentForm } from "./CommentForm";


interface CommentsSectionProps {
    postId: number;
    isVisible: boolean;
    user: { name: string } | null;
}

export const CommentsSection: React.FC<CommentsSectionProps> = ({ postId, isVisible, user }) => {
    const [commentText, setCommentText] = useState("");
    const addCommentMutation = useAddCommentMutation();
    const { data: comments = [], isLoading: commentsLoading } = useCommentsQuery(
        isVisible ? postId : 0
    );

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!commentText.trim() || !user) return;

        addCommentMutation.mutate({
            postId,
            content: commentText.trim(),
        });
        setCommentText("");
    };

    if (!isVisible) return null;

    return (
        <div className="mt-4 pt-4 border-t border-gray-100">
            <CommentsList comments={comments} isLoading={commentsLoading} />

            {user && (
                <CommentForm
                    userInitial={user.name}
                    commentText={commentText}
                    isSubmitting={addCommentMutation.isPending}
                    onCommentTextChange={setCommentText}
                    onSubmit={handleSubmit}
                />
            )}
        </div>
    );
};