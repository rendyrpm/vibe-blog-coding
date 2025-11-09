import { useRoute } from "wouter";
import Header from "@/components/Header";
import ArticleView from "@/components/ArticleView";
import Footer from "@/components/Footer";
import heroImage from '@assets/generated_images/Hero_workspace_background_c2fd0169.png';
import techImage from '@assets/generated_images/Tech_blog_featured_image_f3b07ec1.png';
import travelImage from '@assets/generated_images/Travel_blog_featured_image_9677a26a.png';
import writingImage from '@assets/generated_images/Writing_blog_featured_image_04da1e2d.png';
import avatar1 from '@assets/generated_images/Author_avatar_Sarah_918181c7.png';
import avatar2 from '@assets/generated_images/Author_avatar_Michael_bffe17b1.png';

export default function Post() {
  const [, params] = useRoute("/post/:id");
  const postId = params?.id || "1";

  const currentUser = {
    name: "Sarah Johnson",
    imageUrl: avatar1,
  };

  const posts: Record<string, any> = {
    "1": {
      title: "Building a Modern Web Application with React and TypeScript",
      category: "Technology",
      author: { name: "Sarah Johnson", imageUrl: avatar1 },
      readTime: "8 min read",
      publishedDate: "Nov 8, 2025",
      imageUrl: heroImage,
      content: `
        <p>Welcome to this comprehensive guide on building modern web applications. In this article, we'll explore the fundamental concepts and best practices that will help you create scalable, maintainable applications that users love.</p>
        
        <h2>Getting Started with React and TypeScript</h2>
        <p>The combination of React and TypeScript has become the gold standard for modern web development. TypeScript brings type safety to JavaScript, catching errors before they reach production and providing excellent developer experience through intelligent code completion.</p>
        
        <h3>Key Principles</h3>
        <ul>
          <li><strong>Component-based architecture:</strong> Break your UI into reusable, independent pieces</li>
          <li><strong>Type safety with TypeScript:</strong> Catch bugs early and improve code quality</li>
          <li><strong>Responsive design patterns:</strong> Ensure your app works on all devices</li>
          <li><strong>Performance optimization:</strong> Keep your application fast and responsive</li>
        </ul>
        
        <blockquote>
          "The best code is code that doesn't need to be written. The second best is code that writes itself through good abstractions." - Anonymous Developer
        </blockquote>
        
        <h2>Best Practices for Scalable Applications</h2>
        <p>Following industry best practices ensures your code remains maintainable as your project grows. Here are some key recommendations that have stood the test of time:</p>
        
        <ol>
          <li><strong>Write clean, self-documenting code:</strong> Your code should tell a story that other developers can follow</li>
          <li><strong>Test early and often:</strong> Automated tests save time and prevent regressions</li>
          <li><strong>Keep components small and focused:</strong> Each component should do one thing well</li>
          <li><strong>Use consistent naming conventions:</strong> Make your codebase predictable and easy to navigate</li>
          <li><strong>Embrace modern tooling:</strong> Linters, formatters, and type checkers are your friends</li>
        </ol>
        
        <h2>Performance Considerations</h2>
        <p>Performance is not just about speed—it's about creating a smooth, responsive experience for your users. Modern React applications can achieve excellent performance through:</p>
        
        <ul>
          <li>Code splitting and lazy loading</li>
          <li>Optimized bundle sizes</li>
          <li>Efficient state management</li>
          <li>Memoization of expensive computations</li>
        </ul>
        
        <h2>Conclusion</h2>
        <p>By following these guidelines and continuously learning from the community, you'll be well on your way to creating applications that stand the test of time. Remember, great software is built iteratively—start small, test often, and refine continuously.</p>
        
        <p>Happy coding!</p>
      `,
    },
    "2": {
      title: "The Future of Web Development in 2025",
      category: "Technology",
      author: { name: "Sarah Johnson", imageUrl: avatar1 },
      readTime: "6 min read",
      publishedDate: "Nov 7, 2025",
      imageUrl: techImage,
      content: `
        <p>The web development landscape is evolving rapidly. Let's explore the trends shaping the future of how we build for the web.</p>
        
        <h2>Emerging Technologies</h2>
        <p>From AI-powered development tools to new frameworks, the future is exciting.</p>
      `,
    },
    "3": {
      title: "Discovering Hidden Gems in Southeast Asia",
      category: "Travel",
      author: { name: "Michael Chen", imageUrl: avatar2 },
      readTime: "8 min read",
      publishedDate: "Nov 6, 2025",
      imageUrl: travelImage,
      content: `
        <p>Join me on an unforgettable journey through Southeast Asia's lesser-known destinations.</p>
        
        <h2>Off the Beaten Path</h2>
        <p>These destinations offer authentic experiences away from tourist crowds.</p>
      `,
    },
    "4": {
      title: "Mastering the Art of Storytelling",
      category: "Writing",
      author: { name: "Sarah Johnson", imageUrl: avatar1 },
      readTime: "5 min read",
      publishedDate: "Nov 5, 2025",
      imageUrl: writingImage,
      content: `
        <p>Storytelling is an ancient art that remains relevant in our modern world.</p>
        
        <h2>The Power of Stories</h2>
        <p>Learn how to craft narratives that resonate with your audience.</p>
      `,
    },
  };

  const post = posts[postId] || posts["1"];

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentUser={currentUser} />
      <main className="flex-1">
        <ArticleView {...post} />
      </main>
      <Footer />
    </div>
  );
}
