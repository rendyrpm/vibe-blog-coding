import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PenSquare, Trash2, Edit } from "lucide-react";
import techImage from '@assets/generated_images/Tech_blog_featured_image_f3b07ec1.png';
import writingImage from '@assets/generated_images/Writing_blog_featured_image_04da1e2d.png';
import avatar1 from '@assets/generated_images/Author_avatar_Sarah_918181c7.png';

export default function MyPosts() {
  const currentUser = {
    name: "Sarah Johnson",
    imageUrl: avatar1,
  };

  const [publishedPosts] = useState([
    {
      id: "1",
      title: "Building a Modern Web Application with React and TypeScript",
      category: "Technology",
      publishedDate: "Nov 8, 2025",
      imageUrl: techImage,
      status: "published" as const,
    },
    {
      id: "4",
      title: "Mastering the Art of Storytelling",
      category: "Writing",
      publishedDate: "Nov 5, 2025",
      imageUrl: writingImage,
      status: "published" as const,
    },
  ]);

  const [draftPosts] = useState([
    {
      id: "5",
      title: "Understanding Modern CSS Grid Layouts",
      category: "Technology",
      publishedDate: "Draft",
      imageUrl: techImage,
      status: "draft" as const,
    },
  ]);

  const handleDelete = (id: string) => {
    console.log('Delete post:', id);
  };

  type PostType = typeof publishedPosts[0] | typeof draftPosts[0];

  const PostCard = ({ post }: { post: PostType }) => (
    <Card className="overflow-hidden" data-testid={`card-post-${post.id}`}>
      <div className="flex flex-col sm:flex-row gap-0 sm:gap-6">
        <div className="w-full sm:w-48 h-32 flex-shrink-0">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-full object-cover"
            data-testid={`img-post-${post.id}`}
          />
        </div>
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
                variant={post.status === "published" ? "default" : "secondary"}
                data-testid={`badge-status-${post.id}`}
              >
                {post.status === "published" ? "Published" : "Draft"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="flex-grow pb-3">
            <p className="text-sm text-muted-foreground" data-testid={`text-date-${post.id}`}>
              {post.publishedDate}
            </p>
          </CardContent>
          <CardFooter className="flex-none gap-2">
            <Link href={`/post/${post.id}`} data-testid={`link-edit-${post.id}`}>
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
