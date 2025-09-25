// import React from "react";
// import { EmptyPostsState } from "./PostEmpty";
// import PostCard from "./PostCard";
// import type { Post } from "../../types/post";

// interface PostsListProps {
//   posts: Post[];
//   hasNextPage?: boolean;
//   isFetchingNextPage?: boolean;
//   onLoadMore?: () => void;
// }

// export const PostsList: React.FC<PostsListProps> = ({ posts }) => {
//   if (posts.length === 0) {
//     return <EmptyPostsState />;
//   }

//   return (
//     <div className="space-y-4">
//       {posts.map((post) => (
//         <PostCard key={post.id} post={post} />
//       ))}
//     </div>
//   );
// };

// components/Posts/PostList.tsx
import React from "react";
import { PostCard } from "./PostCard";
import { EmptyPostsState } from "./PostEmpty";
import { Loading } from "../ui/Loading";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";

interface PostsListProps {
  posts: any[];
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  onLoadMore?: () => void;
}

export const PostsList: React.FC<PostsListProps> = ({
  posts,
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
}) => {
  const loadMoreRef = useIntersectionObserver({
    onIntersect: onLoadMore || (() => {}),
    enabled: !!hasNextPage && !isFetchingNextPage,
  });

  if (posts.length === 0 && !isFetchingNextPage) {
    return <EmptyPostsState />;
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      {/* Load more trigger - invisible element that triggers loading when visible */}
      {hasNextPage && (
        <div
          ref={loadMoreRef}
          className="h-10 flex items-center justify-center"
        >
          {isFetchingNextPage && <Loading />}
        </div>
      )}

      {/* Show loading spinner at the bottom when fetching more */}
      {isFetchingNextPage && (
        <div className="flex justify-center py-4">
          <Loading />
        </div>
      )}
    </div>
  );
};
