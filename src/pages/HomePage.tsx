import React from "react";
import PostForm from "../components/Posts/PostForm";
import { usePostsQuery, useInfinitePostsQuery } from "../hooks/usePost";
import { Loading } from "../components/ui/Loading";
import { PostsList } from "../components/Posts/PostList";
import { ErrorState } from "../components/Posts/PostError";
// Loading State Component
const LoadingState: React.FC = () => (
  <div className="space-y-6">
    <PostForm />
    <Loading />
  </div>
);

// Main HomePage Component
const HomePage: React.FC = () => {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useInfinitePostsQuery();

  // Handle loading state
  if (isLoading) {
    return <LoadingState />;
  }

  // Handle error state
  if (error) {
    return (
      <div className="space-y-6">
        <PostForm />
        <ErrorState
          message={error.message || "Failed to load posts"}
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  // const posts = postsResponse?.items || [];

  const allPosts = data?.pages.flatMap((page) => page.posts) || [];

  return (
    <div className="space-y-6">
      <PostForm />
      {/* <PostsList posts={posts} /> */}

      <PostsList
        posts={allPosts}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        onLoadMore={fetchNextPage}
      />
    </div>
  );
};

export default HomePage;
