import { Link } from "wouter";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import UserAvatar from "./UserAvatar";

interface BlogPostCardProps {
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

export default function BlogPostCard({
  id,
  title,
  excerpt,
  category,
  author,
  readTime,
  publishedDate,
  imageUrl,
}: BlogPostCardProps) {
  return (
    <Link href={`/post/${id}`} data-testid={`link-post-${id}`}>
      <Card className="overflow-hidden hover-elevate active-elevate-2 transition-transform hover:-translate-y-1 cursor-pointer h-full flex flex-col" data-testid={`card-post-${id}`}>
        <div className="aspect-video w-full overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
            data-testid={`img-post-${id}`}
          />
        </div>
        <CardHeader className="flex-none">
          <Badge 
            variant="secondary" 
            className="w-fit mb-2 text-xs font-semibold uppercase"
            data-testid={`badge-category-${category.toLowerCase()}`}
          >
            {category}
          </Badge>
          <h3 className="text-2xl font-bold leading-tight line-clamp-2" data-testid={`text-title-${id}`}>
            {title}
          </h3>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-muted-foreground line-clamp-3 leading-relaxed" data-testid={`text-excerpt-${id}`}>
            {excerpt}
          </p>
        </CardContent>
        <CardFooter className="flex-none">
          <div className="flex items-center gap-3 w-full">
            <UserAvatar name={author.name} imageUrl={author.imageUrl} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate" data-testid={`text-author-${id}`}>
                {author.name}
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span data-testid={`text-date-${id}`}>{publishedDate}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span data-testid={`text-readtime-${id}`}>{readTime}</span>
                </div>
              </div>
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
