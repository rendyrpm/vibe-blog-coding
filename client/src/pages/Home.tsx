import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BlogGrid from "@/components/BlogGrid";
import Footer from "@/components/Footer";
import type { PostWithAuthor } from "@shared/schema";
import { format } from "date-fns";

export default function Home() {
  const { user } = useAuth();

  const { data: posts = [], isLoading } = useQuery<PostWithAuthor[]>({
    queryKey: ["/api/posts"],
  });

  const formatPost = (post: PostWithAuthor) => {
    const authorName = post.author.firstName && post.author.lastName
      ? `${post.author.firstName} ${post.author.lastName}`
      : post.author.email || "Anonymous";

    return {
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      author: {
        name: authorName,
        imageUrl: post.author.profileImageUrl || undefined,
      },
      readTime: post.readTime,
      publishedDate: format(new Date(post.createdAt!), "MMM d, yyyy"),
      imageUrl: post.imageUrl || "",
    };
  };

  const currentUser = user ? {
    name: user.firstName && user.lastName
      ? `${user.firstName} ${user.lastName}`
      : user.email || "User",
    imageUrl: user.profileImageUrl || undefined,
  } : undefined;

  const [featuredPost, ...restPosts] = posts;
  const formattedRestPosts = restPosts.map(formatPost);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header currentUser={currentUser} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading posts...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentUser={currentUser} />
      <main className="flex-1">
        {featuredPost && (
          <Hero {...formatPost(featuredPost)} postId={featuredPost.id} />
        )}
        <BlogGrid posts={formattedRestPosts} title="Latest Articles" />
      </main>
      <Footer />
    </div>
  );
}
