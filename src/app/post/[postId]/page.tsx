import { AnswerList } from "~/components/shared/AnswerList";
import { CreateAnswerCard } from "~/components/shared/CreateAnswerCard";
import { PostDetailCard } from "~/components/shared/PostDetailCard";
import { api } from "~/trpc/server";

export default async function PostDetail({
  params,
}: {
  params: Promise<{ postId: string }>;
}) {
  const { postId } = await params;

  const PostDetail = await api.post.getPostById({ postId });

  return (
    <div className="space-y-8">
      {/* post detail card */}
      <PostDetailCard
      postId={postId}
        createdAt={PostDetail?.createdAt ?? new Date()}
        description={PostDetail?.description ?? ""}
        title={PostDetail?.title ?? ""}
        username={PostDetail?.author.username ?? ""}
        userImage={PostDetail?.author.image ?? ""}
        isAnswered={!!PostDetail?.answeredAt}
      />

      <CreateAnswerCard postId={postId} />

      <AnswerList postId={postId} />
    </div>
  );
}
