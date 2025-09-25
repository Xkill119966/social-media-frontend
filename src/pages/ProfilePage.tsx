import React, { useState } from "react";
import { Edit3, Trash2 } from "lucide-react";
import { useAuthStore } from "../stores/authStore";
import {
  usePostsQuery,
  useUpdatePostMutation,
  useDeletePostMutation,
} from "../hooks/usePost";
import type { Post } from "../types/post";

const ProfilePage: React.FC = () => {
  const { user } = useAuthStore();
  const { data: postsResponse, isLoading } = usePostsQuery();
  const updatePostMutation = useUpdatePostMutation();
  const deletePostMutation = useDeletePostMutation();

  const [editingPost, setEditingPost] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  if (!user) return null;

  const posts = postsResponse?.items || [];

  // Filter posts by current user
  const userPosts = posts.filter((post) => post.author_id === user.id);

  // Calculate stats from user posts
  const totalLikes = userPosts.reduce(
    (sum, post) => sum + post.reaction_count,
    0
  );
  const totalComments = userPosts.reduce(
    (sum, post) => sum + post.comment_count,
    0
  );

  const handleEditPost = (post: Post) => {
    setEditingPost(post.id);
    setEditTitle(post.title);
    setEditContent(post.content);
  };

  const handleSaveEdit = async (postId: number) => {
    if (editContent.trim()) {
      try {
        await updatePostMutation.mutateAsync({
          postId,
          updates: {
            title: editTitle.trim(),
            content: editContent.trim(),
          },
        });
        setEditingPost(null);
        setEditTitle("");
        setEditContent("");
      } catch (error) {
        console.error("Failed to update post:", error);
      }
    }
  };

  const handleCancelEdit = () => {
    setEditingPost(null);
    setEditTitle("");
    setEditContent("");
  };

  const handleDeletePost = async (postId: number) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await deletePostMutation.mutateAsync(postId);
      } catch (error) {
        console.error("Failed to delete post:", error);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 animate-pulse">
          <div className="text-center">
            <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-32 mx-auto mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-48 mx-auto mb-6"></div>
            <div className="flex justify-center gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="text-center">
                  <div className="h-8 bg-gray-200 rounded w-8 mx-auto mb-1"></div>
                  <div className="h-4 bg-gray-200 rounded w-12 mx-auto"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Profile</h1>

          <div className="flex flex-col items-center mb-6">
            <div className="w-20 h-20 rounded-full overflow-hidden mb-4">
              <div className="w-full h-full bg-gray-200 flex items-center justify-center font-bold text-2xl text-gray-600">
                {user.name.charAt(0).toUpperCase()}
              </div>
            </div>
            <h2 className="text-xl font-semibold text-gray-900">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {userPosts.length}
              </div>
              <div className="text-sm text-gray-600">Posts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {totalLikes}
              </div>
              <div className="text-sm text-gray-600">Likes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {totalComments}
              </div>
              <div className="text-sm text-gray-600">Comments</div>
            </div>
          </div>
        </div>
      </div>

      {/* User Posts */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Posts</h3>

        {userPosts.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Edit3 size={24} className="text-gray-400" />
            </div>
            <p className="text-gray-600">You haven't posted anything yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {userPosts
              .sort(
                (a, b) =>
                  new Date(b.created_at).getTime() -
                  new Date(a.created_at).getTime()
              )
              .map((post) => (
                <div
                  key={post.id}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full overflow-hidden">
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center font-semibold text-gray-600 text-sm">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(post.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEditPost(post)}
                        disabled={updatePostMutation.isPending}
                        className="p-1 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        onClick={() => handleDeletePost(post.id)}
                        disabled={deletePostMutation.isPending}
                        className="p-1 text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {editingPost === post.id ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        placeholder="Post title"
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                      />
                      <textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                        rows={3}
                        maxLength={500}
                      />
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleSaveEdit(post.id)}
                          disabled={updatePostMutation.isPending}
                          className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm disabled:opacity-50"
                        >
                          {updatePostMutation.isPending ? "Saving..." : "Save"}
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      {post.title && (
                        <h4 className="font-semibold text-gray-900 mb-2">
                          {post.title}
                        </h4>
                      )}
                      <p className="text-gray-900 mb-3">{post.content}</p>
                      {post.image && (
                        <div className="mb-3">
                          <img
                            src={`${
                              import.meta.env.VITE_API_URL ||
                              "http://localhost:3000"
                            }${post.image}`}
                            alt="Post content"
                            className="w-full max-h-64 object-cover rounded-lg"
                          />
                        </div>
                      )}
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{post.reaction_count} likes</span>
                        <span>{post.comment_count} comments</span>
                      </div>
                    </>
                  )}
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
