import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BlogGrid from "@/components/BlogGrid";
import Footer from "@/components/Footer";
import heroImage from '@assets/generated_images/Hero_workspace_background_c2fd0169.png';
import techImage from '@assets/generated_images/Tech_blog_featured_image_f3b07ec1.png';
import travelImage from '@assets/generated_images/Travel_blog_featured_image_9677a26a.png';
import writingImage from '@assets/generated_images/Writing_blog_featured_image_04da1e2d.png';
import avatar1 from '@assets/generated_images/Author_avatar_Sarah_918181c7.png';
import avatar2 from '@assets/generated_images/Author_avatar_Michael_bffe17b1.png';

export default function Home() {
  const currentUser = {
    name: "Sarah Johnson",
    imageUrl: avatar1,
  };

  const posts = [
    {
      id: "2",
      title: "The Future of Web Development in 2025",
      excerpt: "Exploring upcoming trends and technologies that will shape how we build web applications in the coming years.",
      category: "Technology",
      author: { name: "Sarah Johnson", imageUrl: avatar1 },
      readTime: "6 min read",
      publishedDate: "Nov 7, 2025",
      imageUrl: techImage,
    },
    {
      id: "3",
      title: "Discovering Hidden Gems in Southeast Asia",
      excerpt: "Join me on a journey through lesser-known destinations that offer authentic cultural experiences and breathtaking landscapes.",
      category: "Travel",
      author: { name: "Michael Chen", imageUrl: avatar2 },
      readTime: "8 min read",
      publishedDate: "Nov 6, 2025",
      imageUrl: travelImage,
    },
    {
      id: "4",
      title: "Mastering the Art of Storytelling",
      excerpt: "Learn proven techniques to craft compelling narratives that engage readers and leave a lasting impact.",
      category: "Writing",
      author: { name: "Sarah Johnson", imageUrl: avatar1 },
      readTime: "5 min read",
      publishedDate: "Nov 5, 2025",
      imageUrl: writingImage,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentUser={currentUser} />
      <main className="flex-1">
        <Hero
          title="Building a Modern Web Application with React and TypeScript"
          excerpt="Discover the best practices and patterns for creating scalable, maintainable applications that your users will love."
          category="Technology"
          author={{ name: "Sarah Johnson", imageUrl: avatar1 }}
          readTime="8 min read"
          publishedDate="Nov 8, 2025"
          imageUrl={heroImage}
          postId="1"
        />
        <BlogGrid posts={posts} title="Latest Articles" />
      </main>
      <Footer />
    </div>
  );
}
