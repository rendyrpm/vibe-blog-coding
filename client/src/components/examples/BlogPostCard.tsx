import BlogPostCard from '../BlogPostCard'
import image from '@assets/generated_images/Tech_blog_featured_image_f3b07ec1.png'
import avatar from '@assets/generated_images/Author_avatar_Michael_bffe17b1.png'

export default function BlogPostCardExample() {
  return (
    <div className="max-w-sm p-4">
      <BlogPostCard
        id="1"
        title="Getting Started with TypeScript: A Comprehensive Guide"
        excerpt="Learn the fundamentals of TypeScript and how it can improve your development workflow with type safety and better tooling."
        category="Technology"
        author={{ name: "Michael Chen", imageUrl: avatar }}
        readTime="5 min read"
        publishedDate="Nov 7, 2025"
        imageUrl={image}
      />
    </div>
  )
}
