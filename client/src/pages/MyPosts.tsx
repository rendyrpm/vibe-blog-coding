import { useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest, queryClient } from "@/lib/queryClient";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PenSquare, Trash2, Edit } from "lucide-react";
import type { Post } from "@shared/schema";
import { format } from "date-fns";

export default function MyPosts() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, authLoading, toast]);

  const { data: posts = [], isLoading } = useQuery<Post[]>({
    queryKey: ["/api/posts/my"],
    enabled: isAuthenticated,
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/posts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts/my"] });
      toast({
        title: "Success",
        description: "Post deleted successfully",
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to delete post",
        variant: "destructive",
      });
    },
  });

  const currentUser = user ? {
    name: user.firstName && user.lastName
      ? `${user.firstName} ${user.lastName}`
      : user.email || "User",
    imageUrl: user.profileImageUrl || undefined,
  } : undefined;

  const publishedPosts = posts.filter(p => !p.isDraft);
  const draftPosts = posts.filter(p => p.isDraft);

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this post?")) {
      deleteMutation.mutate(id);
    }
  };

  type PostType = Post;

  const PostCard = ({ post }: { post: PostType }) => (
    <Card className="overflow-hidden" data-testid={`card-post-${post.id}`}>
      <div className="flex flex-col sm:flex-row gap-0 sm:gap-6">
        {post.imageUrl && (
          <div className="w-full sm:w-48 h-32 flex-shrink-0">
            <img
              src={post.imageUrl}
              alt={post.title}
              className="w-full h-full object-cover"
              data-testid={`img-post-${post.id}`}
            />
          </div>
        )}
        <div className="flex-1 flex flex-col">
          <CardHeader className="flex-none pb-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <Badge 
                  variant="secondary" 
                  className="mb-2 text-xs"
                  data-testid={`badge-category-${post.id}`}
                >
                  {post.category}
                </Badge>
                <h3 className="text-xl font-bold line-clamp-2" data-testid={`text-title-${post.id}`}>
                  {post.title}
                </h3>
              </div>
              <Badge 
                variant={post.isDraft ? "secondary" : "default"}
                data-testid={`badge-status-${post.id}`}
              >
                {post.isDraft ? "Draft" : "Published"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="flex-grow pb-3">
            <p className="text-sm text-muted-foreground" data-testid={`text-date-${post.id}`}>
              {post.createdAt ? format(new Date(post.createdAt), "MMM d, yyyy") : ""}
            </p>
          </CardContent>
          <CardFooter className="flex-none gap-2">
            <Link href={`/write?id=${post.id}`} data-testid={`link-edit-${post.id}`}>
              <Button variant="outline" size="sm" className="gap-2">
                <Edit className="h-4 w-4" />
                Edit
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2"
              onClick={() => handleDelete(post.id)}
              disabled={deleteMutation.isPending}
              data-testid={`button-delete-${post.id}`}
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </CardFooter>
        </div>
      </div>
    </Card>
  );

  if (authLoading || isLoading) {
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
        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold" data-testid="text-page-title">My Posts</h1>
            <Link href="/write" data-testid="link-new-post">
              <Button size="default" className="gap-2">
                <PenSquare className="h-4 w-4" />
                New Post
              </Button>
            </Link>
          </div>

          <Tabs defaultValue="published" className="w-full">
            <TabsList className="mb-8" data-testid="tabs-posts">
              <TabsTrigger value="published" data-testid="tab-published">
                Published ({publishedPosts.length})
              </TabsTrigger>
              <TabsTrigger value="drafts" data-testid="tab-drafts">
                Drafts ({draftPosts.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="published" className="space-y-4">
              {publishedPosts.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-muted-foreground text-lg" data-testid="text-no-published">
                    No published posts yet.
                  </p>
                </div>
              ) : (
                publishedPosts.map((post) => <PostCard key={post.id} post={post} />)
              )}
            </TabsContent>

            <TabsContent value="drafts" className="space-y-4">
              {draftPosts.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-muted-foreground text-lg" data-testid="text-no-drafts">
                    No drafts yet.
                  </p>
                </div>
              ) : (
                draftPosts.map((post) => <PostCard key={post.id} post={post} />)
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}
