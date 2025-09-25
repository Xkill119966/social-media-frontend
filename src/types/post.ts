export interface Post {
  id: number;
  title: string;
  content: string;
  image: string | null;
  created_at: string;
  author_id: number;
  author_name: string;
  reaction_count: number;
  comment_count: number;
  user_has_liked: boolean; // Add this field
}

export interface PostsResponse {
  items: Post[];
  pagination: {
    page: number;
    limit: number;
    hasMore: boolean;
  };
}

export interface CreatePostRequest {
  title: string;
  content: string;
  image?: File | null;
}

export interface UpdatePostRequest {
  title?: string;
  content?: string;
  image?: File | null;
}

export interface Comment {
  id: number;
  post_id: number;
  user_id: number;
  content: string;
  created_at: string;
  author_name: string;
}

export interface CreateCommentRequest {
  content: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
