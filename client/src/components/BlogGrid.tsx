import BlogPostCard from "./BlogPostCard";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: {
    name: string;
    imageUrl?: string;
  };
  readTime: string;
  publishedDate: string;
  imageUrl: string;
}

interface BlogGridProps {
  posts: BlogPost[];
  title?: string;
}

export default function BlogGrid({ posts, title }: BlogGridProps) {
  return (
    <section className="w-full py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6">
        {title && (
          <h2 className="text-3xl md:text-4xl font-bold mb-8" data-testid="text-section-title">
            {title}
          </h2>
        )}
        
        {posts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg" data-testid="text-no-posts">
              No posts yet. Start writing to share your thoughts!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <BlogPostCard key={post.id} {...post} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
