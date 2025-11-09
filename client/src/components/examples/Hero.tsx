import Hero from '../Hero'
import heroImage from '@assets/generated_images/Hero_workspace_background_c2fd0169.png'
import avatar from '@assets/generated_images/Author_avatar_Sarah_918181c7.png'

export default function HeroExample() {
  return (
    <Hero
      title="Building a Modern Web Application with React and TypeScript"
      excerpt="Discover the best practices and patterns for creating scalable, maintainable applications that your users will love."
      category="Technology"
      author={{ name: "Sarah Johnson", imageUrl: avatar }}
      readTime="8 min read"
      publishedDate="Nov 8, 2025"
      imageUrl={heroImage}
      postId="1"
    />
  )
}
