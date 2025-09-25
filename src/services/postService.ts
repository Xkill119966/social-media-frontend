import type {
  Post,
  PostsResponse,
  CreatePostRequest,
  UpdatePostRequest,
  Comment,
  ApiResponse,
} from "../types/post";
import api from "../api/index";

export const postService = {
  // Fetch all posts with pagination
  getAllPosts: async (
    page: number = 1,
    limit: number = 10
  ): Promise<PostsResponse> => {
    try {
      const response = await api.get<ApiResponse<PostsResponse>>(
        `/posts?page=${page}&limit=${limit}`
      );
      return response.data.data;
    } catch (error: any) {
      console.error("Get posts error:", error);
      throw new Error(error.response?.data?.message || "Failed to fetch posts");
    }
  },

  // Fetch a single post by ID
  getPostById: async (id: number): Promise<Post> => {
    try {
      const response = await api.get<ApiResponse<Post>>(`/posts/${id}`);
      return response.data.data;
    } catch (error: any) {
      console.error("Get post error:", error);
      throw new Error(
        error.response?.data?.message || `Failed to fetch post with id ${id}`
      );
    }
  },

  // Create a new post
  createPost: async (postData: CreatePostRequest): Promise<Post> => {
    try {
      const formData = new FormData();
      formData.append("title", postData.title);
      formData.append("content", postData.content);

      if (postData.image) {
        formData.append("image", postData.image);
      }

      const response = await api.post<ApiResponse<Post>>("/posts", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return response.data.data;
    } catch (error: any) {
      console.error("Create post error:", error);
      throw new Error(error.response?.data?.message || "Failed to create post");
    }
  },

  // Update an existing post
  updatePost: async (
    id: number,
    postData: UpdatePostRequest
  ): Promise<Post> => {
    try {
      const formData = new FormData();

      if (postData.title) {
        formData.append("title", postData.title);
      }
      if (postData.content) {
        formData.append("content", postData.content);
      }
      if (postData.image) {
        formData.append("image", postData.image);
      }

      const response = await api.put<ApiResponse<Post>>(
        `/posts/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      return response.data.data;
    } catch (error: any) {
      console.error("Update post error:", error);
      throw new Error(
        error.response?.data?.message || `Failed to update post with id ${id}`
      );
    }
  },

  // Delete a post
  deletePost: async (id: number): Promise<void> => {
    try {
      await api.delete(`/posts/${id}`);
    } catch (error: any) {
      console.error("Delete post error:", error);
      throw new Error(
        error.response?.data?.message || `Failed to delete post with id ${id}`
      );
    }
  },

  // Toggle like on a post
  toggleLike: async (postId: number): Promise<void> => {
    try {
      await api.post(`/posts/${postId}/reaction`, {
        type: "like",
      });
    } catch (error: any) {
      console.error("Toggle like error:", error);
      throw new Error(error.response?.data?.message || "Failed to toggle like");
    }
  },

  // Get comments for a post
  getComments: async (postId: number): Promise<Comment[]> => {
    try {
      const response = await api.get<ApiResponse<Comment[]>>(
        `/posts/${postId}/comments`
      );
      return response.data.data;
    } catch (error: any) {
      console.error("Get comments error:", error);
      throw new Error(
        error.response?.data?.message || "Failed to fetch comments"
      );
    }
  },

  // Add comment to a post
  addComment: async (postId: number, content: string): Promise<Comment> => {
    try {
      const response = await api.post<ApiResponse<Comment>>(
        `/posts/${postId}/comments`,
        {
          content,
        }
      );
      return response.data.data;
    } catch (error: any) {
      console.error("Add comment error:", error);
      throw new Error(error.response?.data?.message || "Failed to add comment");
    }
  },
};
