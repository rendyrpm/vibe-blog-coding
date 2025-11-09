import BlogGrid from '../BlogGrid'
import image1 from '@assets/generated_images/Tech_blog_featured_image_f3b07ec1.png'
import image2 from '@assets/generated_images/Travel_blog_featured_image_9677a26a.png'
import image3 from '@assets/generated_images/Writing_blog_featured_image_04da1e2d.png'
import avatar1 from '@assets/generated_images/Author_avatar_Sarah_918181c7.png'
import avatar2 from '@assets/generated_images/Author_avatar_Michael_bffe17b1.png'

export default function BlogGridExample() {
  const posts = [
    {
      id: "1",
      title: "The Future of Web Development",
      excerpt: "Exploring upcoming trends and technologies that will shape how we build web applications.",
      category: "Technology",
      author: { name: "Sarah Johnson", imageUrl: avatar1 },
      readTime: "6 min read",
      publishedDate: "Nov 8, 2025",
      imageUrl: image1,
    },
    {
      id: "2",
      title: "Discovering Hidden Gems in Southeast Asia",
      excerpt: "Join me on a journey through lesser-known destinations that offer authentic cultural experiences.",
      category: "Travel",
      author: { name: "Michael Chen", imageUrl: avatar2 },
      readTime: "8 min read",
      publishedDate: "Nov 7, 2025",
      imageUrl: image2,
    },
    {
      id: "3",
      title: "Mastering the Art of Storytelling",
      excerpt: "Learn techniques to craft compelling narratives that engage and inspire your readers.",
      category: "Writing",
      author: { name: "Sarah Johnson", imageUrl: avatar1 },
      readTime: "5 min read",
      publishedDate: "Nov 6, 2025",
      imageUrl: image3,
    },
  ]

  return <BlogGrid posts={posts} title="Latest Articles" />
}
