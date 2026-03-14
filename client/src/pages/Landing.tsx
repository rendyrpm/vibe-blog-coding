import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PenSquare, BookOpen, Users, Zap } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import heroImage from '@assets/generated_images/Hero_workspace_background_c2fd0169.png';

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PenSquare className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">ModernBlog</span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button onClick={handleLogin} data-testid="button-login">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
          
          <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 text-white text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight" data-testid="text-hero-title">
              Share Your Story with the World
            </h1>
            
            <p className="text-xl md:text-2xl mb-12 text-white/90 leading-relaxed max-w-3xl mx-auto" data-testid="text-hero-subtitle">
              A modern blog platform for writers and readers. Create, publish, and share your ideas with an engaged community.
            </p>
            
            <Button 
              size="lg" 
              className="bg-white text-black dark:text-black hover:bg-white/90 text-lg px-8 py-6 h-auto"
              onClick={handleLogin}
              data-testid="button-hero-get-started"
            >
              <PenSquare className="mr-2 h-5 w-5" />
              Start Writing Today
            </Button>
          </div>
        </section>

        <section className="py-24 bg-card">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4" data-testid="text-features-title">
                Everything You Need to Blog
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Simple, powerful tools to help you write and share your best work
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card data-testid="card-feature-editor">
                <CardHeader>
                  <PenSquare className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Rich Editor</CardTitle>
                  <CardDescription>
                    Write with a clean, distraction-free editor that supports formatting, images, and code blocks
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card data-testid="card-feature-drafts">
                <CardHeader>
                  <BookOpen className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Drafts & Publishing</CardTitle>
                  <CardDescription>
                    Save drafts and publish when ready. Edit and update your posts anytime
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card data-testid="card-feature-readers">
                <CardHeader>
                  <Users className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Engaged Readers</CardTitle>
                  <CardDescription>
                    Share your posts and connect with readers who care about your content
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card data-testid="card-feature-fast">
                <CardHeader>
                  <Zap className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Lightning Fast</CardTitle>
                  <CardDescription>
                    Modern, responsive design that works beautifully on all devices
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-6" data-testid="text-cta-title">
              Ready to Start Writing?
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Join our community of writers and share your unique perspective with the world
            </p>
            <Button 
              size="lg" 
              onClick={handleLogin}
              data-testid="button-cta-get-started"
            >
              Get Started for Free
            </Button>
          </div>
        </section>
      </main>

      <footer className="w-full bg-card border-t py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-muted-foreground text-sm">
          <p>© 2025 ModernBlog. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
