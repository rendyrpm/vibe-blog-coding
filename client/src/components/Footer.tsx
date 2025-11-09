import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribe:', email);
    setEmail("");
  };

  return (
    <footer className="w-full bg-card border-t mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="font-bold text-lg mb-4" data-testid="text-footer-about">About</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              ModernBlog is a platform for writers and readers to share ideas, stories, and knowledge with the world.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4" data-testid="text-footer-links">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" data-testid="link-footer-home">
                  <span className="text-muted-foreground text-sm hover:text-foreground cursor-pointer transition-colors">
                    Home
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/my-posts" data-testid="link-footer-my-posts">
                  <span className="text-muted-foreground text-sm hover:text-foreground cursor-pointer transition-colors">
                    My Posts
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/write" data-testid="link-footer-write">
                  <span className="text-muted-foreground text-sm hover:text-foreground cursor-pointer transition-colors">
                    Write
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4" data-testid="text-footer-social">Connect</h3>
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => console.log('Twitter clicked')}
                data-testid="button-social-twitter"
              >
                <Twitter className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => console.log('Github clicked')}
                data-testid="button-social-github"
              >
                <Github className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => console.log('LinkedIn clicked')}
                data-testid="button-social-linkedin"
              >
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => console.log('Email clicked')}
                data-testid="button-social-email"
              >
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4" data-testid="text-footer-newsletter">Newsletter</h3>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="input-newsletter-email"
              />
              <Button type="submit" className="w-full" data-testid="button-subscribe">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center">
          <p className="text-muted-foreground text-sm" data-testid="text-copyright">
            © 2025 ModernBlog. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
