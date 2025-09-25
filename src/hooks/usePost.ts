import {
  useMutation,
  useQuery,
  useQueryClient,
  useInfiniteQuery,
} from "@tanstack/react-query";
import { postService } from "../services/postService";
import type { CreatePostRequest, UpdatePostRequest } from "../types/post";

export const postsKeys = {
  all: ["posts"] as const,
  lists: () => [...postsKeys.all, "list"] as const,
  list: (filters: Record<string, any>) =>
    [...postsKeys.lists(), { filters }] as const,
  details: () => [...postsKeys.all, "detail"] as const,
  detail: (id: number) => [...postsKeys.details(), id] as const,
  userPosts: (userId: number) => [...postsKeys.all, "user", userId] as const,
  comments: (postId: number) => [...postsKeys.all, "comments", postId] as const,
};

// Get posts query with pagination
export const usePostsQuery = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: postsKeys.list({ page, limit }),
    queryFn: () => postService.getAllPosts(page, limit),
    staleTime: 1000 * 60 * 2, // 2 minutes
    gcTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Infinite posts query for infinite scrolling
export const useInfinitePostsQuery = (limit = 10) => {
  return useInfiniteQuery({
    queryKey: postsKeys.list({ infinite: true, limit }),
    queryFn: async ({ pageParam = 1 }) => {
      const response = await postService.getAllPosts(pageParam, limit);
      return {
        posts: response.items,
        nextPage: pageParam + 1,
        hasMore: response.pagination.hasMore,
      };
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      return lastPage.hasMore ? lastPage.nextPage : undefined;
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
    gcTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Get user posts query
export const useUserPostsQuery = (userId: number, page = 1, limit = 10) => {
  return useQuery({
    queryKey: postsKeys.userPosts(userId),
    queryFn: () => postService.getAllPosts(page, limit),
    enabled: !!userId,
    staleTime: 1000 * 60 * 2, // 2 minutes
    gcTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Get single post query
export const usePostQuery = (postId: number) => {
  return useQuery({
    queryKey: postsKeys.detail(postId),
    queryFn: () => postService.getPostById(postId),
    enabled: !!postId,
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes
  });
};

// Create post mutation
export const useCreatePostMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (postData: CreatePostRequest) =>
      postService.createPost(postData),
    onSuccess: (newPost) => {
      // Invalidate posts lists to refetch
      queryClient.invalidateQueries({ queryKey: postsKeys.lists() });

      // Optimistically add to cache
      queryClient.setQueryData(postsKeys.detail(newPost.id), newPost);

      console.log("✅ Post created successfully:", newPost.id);
    },
    onError: (error: any) => {
      console.error("❌ Failed to create post:", error.message);
    },
  });
};

// Update post mutation
export const useUpdatePostMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      postId,
      updates,
    }: {
      postId: number;
      updates: UpdatePostRequest;
    }) => postService.updatePost(postId, updates),
    onSuccess: (updatedPost) => {
      // Update the specific post in cache
      queryClient.setQueryData(postsKeys.detail(updatedPost.id), updatedPost);

      // Invalidate posts lists to refetch
      queryClient.invalidateQueries({ queryKey: postsKeys.lists() });

      console.log("✅ Post updated successfully:", updatedPost.id);
    },
    onError: (error: any) => {
      console.error("❌ Failed to update post:", error.message);
    },
  });
};

// Delete post mutation
export const useDeletePostMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (postId: number) => postService.deletePost(postId),
    onSuccess: (_, postId) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: postsKeys.detail(postId) });

      // Invalidate posts lists to refetch
      queryClient.invalidateQueries({ queryKey: postsKeys.lists() });

      console.log("✅ Post deleted successfully:", postId);
    },
    onError: (error: any) => {
      console.error("❌ Failed to delete post:", error.message);
    },
  });
};

// Toggle like mutation
export const useToggleLikeMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (postId: number) => postService.toggleLike(postId),
    onSuccess: (_, postId) => {
      // Invalidate posts lists to refetch and get updated like counts
      queryClient.invalidateQueries({ queryKey: postsKeys.lists() });
      queryClient.invalidateQueries({ queryKey: postsKeys.detail(postId) });

      console.log("✅ Like toggled successfully for post:", postId);
    },
    onError: (error: any) => {
      console.error("❌ Failed to toggle like:", error.message);
    },
  });
};

// Get comments query
export const useCommentsQuery = (postId: number) => {
  return useQuery({
    queryKey: postsKeys.comments(postId),
    queryFn: () => postService.getComments(postId),
    enabled: !!postId,
    staleTime: 1000 * 60 * 2, // 2 minutes
    gcTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Add comment mutation
export const useAddCommentMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ postId, content }: { postId: number; content: string }) =>
      postService.addComment(postId, content),
    onSuccess: (_, { postId }) => {
      // Invalidate posts lists to refetch and get updated comment counts
      queryClient.invalidateQueries({ queryKey: postsKeys.lists() });
      queryClient.invalidateQueries({ queryKey: postsKeys.detail(postId) });
      queryClient.invalidateQueries({ queryKey: postsKeys.comments(postId) });

      console.log("✅ Comment added successfully to post:", postId);
    },
    onError: (error: any) => {
      console.error("❌ Failed to add comment:", error.message);
    },
  });
};
