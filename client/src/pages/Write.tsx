import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest, queryClient } from "@/lib/queryClient";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Link,
  Image,
  Code,
  Heading2,
} from "lucide-react";
import type { Post } from "@shared/schema";

export default function Write() {
  const [, navigate] = useLocation();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const [postId, setPostId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    setPostId(id);
  }, []);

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

  const { data: existingPost } = useQuery<Post>({
    queryKey: ["/api/posts", postId, "edit"],
    queryFn: async () => {
      if (!postId) return null;
      const response = await fetch(`/api/posts/${postId}/edit`);
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("401: Unauthorized");
        }
        if (response.status === 403) {
          throw new Error("You don't have permission to edit this post");
        }
        throw new Error("Failed to fetch post");
      }
      return response.json();
    },
    enabled: !!postId && isAuthenticated,
  });

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isDraft, setIsDraft] = useState(true);

  useEffect(() => {
    if (existingPost) {
      setTitle(existingPost.title);
      setContent(existingPost.content);
      setCategory(existingPost.category);
      setImageUrl(existingPost.imageUrl || "");
      setIsDraft(existingPost.isDraft);
    }
  }, [existingPost]);

  const saveMutation = useMutation({
    mutationFn: async (saveIsDraft: boolean) => {
      const excerpt = content.replace(/<[^>]*>/g, "").slice(0, 200);
      const wordCount = content.split(/\s+/).length;
      const readTime = `${Math.ceil(wordCount / 200)} min read`;

      const postData = {
        title,
        content,
        excerpt,
        category,
        imageUrl: imageUrl || null,
        isDraft: saveIsDraft,
        readTime,
      };

      if (postId) {
        return apiRequest("PATCH", `/api/posts/${postId}`, postData);
      } else {
        return apiRequest("POST", "/api/posts", postData);
      }
    },
    onSuccess: (data: any, saveIsDraft: boolean) => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts/my"] });
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      toast({
        title: "Success",
        description: saveIsDraft ? "Draft saved successfully" : "Post published successfully",
      });
      if (!saveIsDraft) {
        setTimeout(() => navigate("/my-posts"), 1000);
      } else if (!postId && data.id) {
        setPostId(data.id);
        window.history.replaceState({}, "", `/write?id=${data.id}`);
      }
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
        description: "Failed to save post",
        variant: "destructive",
      });
    },
  });

  const handleToolbarClick = (tool: string) => {
    console.log(`Toolbar action: ${tool}`);
  };

  const handleSaveDraft = () => {
    saveMutation.mutate(true);
  };

  const handlePublish = () => {
    if (!title || !content || !category) {
      toast({
        title: "Missing fields",
        description: "Please fill in title, category, and content before publishing",
        variant: "destructive",
      });
      return;
    }
    saveMutation.mutate(false);
  };

  const currentUser = user ? {
    name: user.firstName && user.lastName
      ? `${user.firstName} ${user.lastName}`
      : user.email || "User",
    imageUrl: user.profileImageUrl || undefined,
  } : undefined;

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentUser={currentUser} />
      
      <div className="sticky top-16 z-40 bg-background border-b">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Badge variant={isDraft ? "secondary" : "default"} data-testid="badge-status">
                {isDraft ? "Draft" : "Published"}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="default"
                onClick={handleSaveDraft}
                disabled={saveMutation.isPending}
                data-testid="button-save-draft"
              >
                Save Draft
              </Button>
              <Button 
                size="default"
                onClick={handlePublish}
                disabled={saveMutation.isPending}
                data-testid="button-publish"
              >
                Publish
              </Button>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="space-y-6">
            <div>
              <Input
                placeholder="Article Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="text-4xl font-bold border-none px-0 focus-visible:ring-0 placeholder:text-muted-foreground/40"
                data-testid="input-title"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                placeholder="Category (e.g., Technology, Travel)"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border-none px-0 focus-visible:ring-0"
                data-testid="input-category"
              />
              <Input
                placeholder="Featured Image URL (optional)"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="border-none px-0 focus-visible:ring-0"
                data-testid="input-image-url"
              />
            </div>

            <Card>
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleToolbarClick('bold')}
                    data-testid="button-bold"
                  >
                    <Bold className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleToolbarClick('italic')}
                    data-testid="button-italic"
                  >
                    <Italic className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleToolbarClick('heading')}
                    data-testid="button-heading"
                  >
                    <Heading2 className="h-4 w-4" />
                  </Button>
                  <div className="w-px h-6 bg-border mx-1" />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleToolbarClick('bulletList')}
                    data-testid="button-bullet-list"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleToolbarClick('orderedList')}
                    data-testid="button-ordered-list"
                  >
                    <ListOrdered className="h-4 w-4" />
                  </Button>
                  <div className="w-px h-6 bg-border mx-1" />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleToolbarClick('link')}
                    data-testid="button-link"
                  >
                    <Link className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleToolbarClick('image')}
                    data-testid="button-image"
                  >
                    <Image className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleToolbarClick('code')}
                    data-testid="button-code"
                  >
                    <Code className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Write your story... (You can use HTML formatting)"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="min-h-[500px] resize-none border-0 focus-visible:ring-0 text-base leading-relaxed"
                  data-testid="textarea-content"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
