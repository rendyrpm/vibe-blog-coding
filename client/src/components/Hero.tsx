import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import UserAvatar from "./UserAvatar";

interface HeroProps {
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
  postId: string;
}

export default function Hero({
  title,
  excerpt,
  category,
  author,
  readTime,
  publishedDate,
  imageUrl,
  postId,
}: HeroProps) {
  return (
    <section className="relative min-h-[500px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 md:py-24 text-white">
        <Badge 
          variant="secondary" 
          className="mb-6 bg-white/20 backdrop-blur-md text-white border-white/30"
          data-testid={`badge-category-${category.toLowerCase()}`}
        >
          {category}
        </Badge>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight" data-testid="text-hero-title">
          {title}
        </h1>
        
        <p className="text-lg md:text-xl mb-8 text-white/90 leading-relaxed max-w-3xl" data-testid="text-hero-excerpt">
          {excerpt}
        </p>
        
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex items-center gap-3">
            <UserAvatar name={author.name} imageUrl={author.imageUrl} size="sm" />
            <div>
              <p className="font-medium text-sm" data-testid="text-author-name">{author.name}</p>
              <div className="flex items-center gap-2 text-sm text-white/80">
                <span data-testid="text-publish-date">{publishedDate}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span data-testid="text-read-time">{readTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <Link href={`/post/${postId}`} data-testid="link-read-post">
          <Button 
            size="lg" 
            className="bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30"
            data-testid="button-read-post"
          >
            Read Article
          </Button>
        </Link>
      </div>
    </section>
  );
}
