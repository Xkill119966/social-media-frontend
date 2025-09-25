import React, { useState, useRef } from "react";
import { Image, X } from "lucide-react";
import { useAuthStore } from "../../stores/authStore";
import { useCreatePostMutation } from "../../hooks/usePost";

const PostForm: React.FC = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { user } = useAuthStore();
  const createPostMutation = useCreatePostMutation();

  const maxLength = 500;
  const remainingChars = maxLength - content.length;

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Now checking that both title and content are provided
    if (!title.trim() || !content.trim() || !user) return;

    try {
      await createPostMutation.mutateAsync({
        title: title.trim(), // Title is now required
        content: content.trim(),
        image: selectedImage,
      });

      // Reset form
      setTitle("");
      setContent("");
      setSelectedImage(null);
      setImagePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error("Failed to create post:", error);
    }
  };

  if (!user) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 mb-6">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden flex-shrink-0">
          <div className="w-full h-full bg-gray-200 flex items-center justify-center font-semibold text-gray-600 text-sm sm:text-base">
            {user.name.charAt(0).toUpperCase()}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          {" "}
          {/* Added min-w-0 for proper text truncation */}
          <div className="flex items-center gap-2 mb-3">
            <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-900 text-white rounded flex items-center justify-center text-xs font-bold">
              S
            </div>
            <span className="font-medium text-gray-900 text-sm sm:text-base">
              Create a post
            </span>
          </div>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Post title"
              className="w-full p-2 sm:p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none transition-all mb-3 text-sm sm:text-base"
              required // Added required attribute
            />

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's happening in your world?"
              className="w-full p-3 sm:p-4 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none transition-all text-sm sm:text-base"
              rows={3}
              maxLength={maxLength}
              required // Added required attribute
            />

            {/* Image Preview */}
            {imagePreview && (
              <div className="mt-4 relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full max-h-48 sm:max-h-64 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-2 right-2 p-1 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors"
                >
                  <X size={14} className="sm:size-4" />
                </button>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageSelect}
              className="hidden"
            />

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-4 gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1 sm:gap-2 text-gray-600 hover:text-gray-900 transition-colors p-1 sm:p-2 rounded-lg hover:bg-gray-50"
                >
                  <Image size={18} className="sm:size-5" />
                  <span className="text-xs sm:text-sm">Photo</span>
                </button>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-normal">
                <span
                  className={`text-xs sm:text-sm ${
                    remainingChars < 50 ? "text-red-500" : "text-gray-500"
                  }`}
                >
                  {remainingChars}/500
                </span>
                <button
                  type="submit"
                  // Updated disabled condition to include title validation
                  disabled={
                    !title.trim() ||
                    !content.trim() ||
                    content.length > maxLength ||
                    createPostMutation.isPending
                  }
                  className="bg-gray-600 text-white px-4 py-2 sm:px-6 sm:py-2 rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium text-sm sm:text-base whitespace-nowrap"
                >
                  {createPostMutation.isPending ? "Posting..." : "Share Post"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PostForm;
