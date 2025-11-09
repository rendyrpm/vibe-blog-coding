import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Share2 } from "lucide-react";
import UserAvatar from "./UserAvatar";

interface ArticleViewProps {
  title: string;
  content: string;
  category: string;
  author: {
    name: string;
    imageUrl?: string;
  };
  readTime: string;
  publishedDate: string;
  imageUrl?: string;
}

export default function ArticleView({
  title,
  content,
  category,
  author,
  readTime,
  publishedDate,
  imageUrl,
}: ArticleViewProps) {
  const handleShare = () => {
    console.log('Share clicked');
  };

  return (
    <article className="w-full">
      <div className="max-w-4xl mx-auto px-6 pt-16 pb-24">
        <Badge 
          variant="secondary" 
          className="mb-6 text-xs font-semibold uppercase"
          data-testid={`badge-category-${category.toLowerCase()}`}
        >
          {category}
        </Badge>
        
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight" data-testid="text-article-title">
          {title}
        </h1>
        
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-8 border-b">
          <div className="flex items-center gap-3">
            <UserAvatar name={author.name} imageUrl={author.imageUrl} size="md" />
            <div>
              <p className="font-medium" data-testid="text-article-author">{author.name}</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span data-testid="text-article-date">{publishedDate}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span data-testid="text-article-readtime">{readTime}</span>
                </div>
              </div>
            </div>
          </div>
          
          <Button 
            variant="outline" 
            size="default" 
            className="gap-2"
            onClick={handleShare}
            data-testid="button-share"
          >
            <Share2 className="h-4 w-4" />
            Share
          </Button>
        </div>
        
        {imageUrl && (
          <div className="mb-12 rounded-lg overflow-hidden">
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-auto"
              data-testid="img-article-hero"
            />
          </div>
        )}
        
        <div 
          className="prose prose-lg max-w-none dark:prose-invert" 
          data-testid="text-article-content"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </article>
  );
}
