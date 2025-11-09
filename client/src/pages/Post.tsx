import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/Header";
import ArticleView from "@/components/ArticleView";
import Footer from "@/components/Footer";
import type { PostWithAuthor } from "@shared/schema";
import { format } from "date-fns";

export default function Post() {
  const [, params] = useRoute("/post/:id");
  const postId = params?.id || "1";
  const { user } = useAuth();

  const { data: post, isLoading } = useQuery<PostWithAuthor>({
    queryKey: ["/api/posts", postId],
    queryFn: async () => {
      const response = await fetch(`/api/posts/${postId}`);
      if (!response.ok) throw new Error("Failed to fetch post");
      return response.json();
    },
  });

  const currentUser = user ? {
    name: user.firstName && user.lastName
      ? `${user.firstName} ${user.lastName}`
      : user.email || "User",
    imageUrl: user.profileImageUrl || undefined,
  } : undefined;

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header currentUser={currentUser} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading post...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header currentUser={currentUser} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Post not found</h1>
            <p className="text-muted-foreground">The post you're looking for doesn't exist.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const authorName = post.author.firstName && post.author.lastName
    ? `${post.author.firstName} ${post.author.lastName}`
    : post.author.email || "Anonymous";

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentUser={currentUser} />
      <main className="flex-1">
        <ArticleView
          title={post.title}
          content={post.content}
          category={post.category}
          author={{
            name: authorName,
            imageUrl: post.author.profileImageUrl || undefined,
          }}
          readTime={post.readTime}
          publishedDate={post.createdAt ? format(new Date(post.createdAt), "MMM d, yyyy") : ""}
          imageUrl={post.imageUrl || undefined}
        />
      </main>
      <Footer />
    </div>
  );
}
