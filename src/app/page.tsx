import type { Metadata } from "next";
import { CreatePostcard } from "~/components/shared/CreatePostCard";
import { HomePostList } from "~/components/shared/HomePostList";

export const metadata: Metadata = {
  title: 'Home Page | QnA Forum',
  description: 'Home page dari web aku'
}

export default async function Home() {
  return (
    <main className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold">Qna Forum</h1>
        <p className="text-muted-foreground">Testing app</p>
      </div>

      <CreatePostcard />

      <HomePostList />
    </main>
  );
}
