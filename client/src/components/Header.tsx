import { Link } from "wouter";
import { PenSquare, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ThemeToggle from "./ThemeToggle";
import UserAvatar from "./UserAvatar";

interface HeaderProps {
  currentUser?: {
    name: string;
    imageUrl?: string;
  };
}

export default function Header({ currentUser }: HeaderProps) {
  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" data-testid="link-home">
          <div className="flex items-center gap-2 hover-elevate active-elevate-2 px-3 py-1.5 rounded-md cursor-pointer">
            <PenSquare className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">ModernBlog</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" data-testid="link-nav-home">
            <span className="text-sm font-medium hover:text-primary cursor-pointer transition-colors">
              Home
            </span>
          </Link>
          <Link href="/my-posts" data-testid="link-nav-my-posts">
            <span className="text-sm font-medium hover:text-primary cursor-pointer transition-colors">
              My Posts
            </span>
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/write" data-testid="link-write">
            <Button size="default" className="gap-2" data-testid="button-write">
              <PenSquare className="h-4 w-4" />
              <span className="hidden sm:inline">Write</span>
            </Button>
          </Link>
          <ThemeToggle />
          {currentUser && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="rounded-full focus:outline-none focus:ring-2 focus:ring-ring" data-testid="button-user-menu">
                  <UserAvatar 
                    name={currentUser.name} 
                    imageUrl={currentUser.imageUrl}
                    size="sm"
                  />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{currentUser.name}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <Link href="/my-posts">
                  <DropdownMenuItem data-testid="menu-my-posts">
                    <User className="mr-2 h-4 w-4" />
                    <span>My Posts</span>
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} data-testid="menu-logout">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </header>
  );
}
