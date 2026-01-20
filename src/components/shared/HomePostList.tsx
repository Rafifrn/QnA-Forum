"use client";

import { api } from "~/trpc/react";
import { PostCard } from "./PostCard";
import { Button } from "../ui/button";

export const HomePostList = () => {
  const paginatedPostQuery = api.post.getPostsPaginated.useInfiniteQuery(
    {
      limit: 5,
    },
    {
      getNextPageParam: ({ nextCursor }) => {
        return nextCursor;
      },
    },
  );

  const handleFetchNextPage = async () => {
    await paginatedPostQuery.fetchNextPage();
  };

  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-bold">Recent Question</h2>
      {/* List of post */}
      <div className="flex flex-col justify-center gap-5">
        {paginatedPostQuery.data?.pages
          .flatMap((page) => page.posts)
          .map((post) => {
            return (
              <PostCard
                id={post.id}
                // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                createdDate={post.createdAt}
                description={post.description}
                title={post.title}
                isAnswered={Boolean(post.answeredAt)}
                totalComments={0}
                username={post.author.username ?? ""}
                userImage={post.author.image ?? ""}
                key={post.id}
              />
            );
          })}

        {paginatedPostQuery.hasNextPage && (
          <Button
            disabled={paginatedPostQuery.isFetching}
            onClick={handleFetchNextPage}
            className="self-center"
          >
            {paginatedPostQuery.isFetching ? "Loading..." : "See More"}
          </Button>
        )}
      </div>
    </div>
  );
};
