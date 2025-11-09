import ArticleView from '../ArticleView'
import image from '@assets/generated_images/Tech_blog_featured_image_f3b07ec1.png'
import avatar from '@assets/generated_images/Author_avatar_Sarah_918181c7.png'

export default function ArticleViewExample() {
  const content = `
    <p>Welcome to this comprehensive guide on building modern web applications. In this article, we'll explore the fundamental concepts and best practices that will help you create scalable, maintainable applications.</p>
    
    <h2>Getting Started</h2>
    <p>The first step in building any application is understanding your requirements. Take time to plan your architecture and consider the user experience from the beginning.</p>
    
    <h3>Key Principles</h3>
    <ul>
      <li>Component-based architecture</li>
      <li>Type safety with TypeScript</li>
      <li>Responsive design patterns</li>
      <li>Performance optimization</li>
    </ul>
    
    <blockquote>
      "The best code is code that doesn't need to be written." - Anonymous
    </blockquote>
    
    <h2>Best Practices</h2>
    <p>Following industry best practices ensures your code remains maintainable as your project grows. Here are some key recommendations:</p>
    
    <ol>
      <li>Write clean, self-documenting code</li>
      <li>Test early and often</li>
      <li>Keep components small and focused</li>
      <li>Use consistent naming conventions</li>
    </ol>
    
    <p>By following these guidelines, you'll be well on your way to creating applications that stand the test of time.</p>
  `

  return (
    <ArticleView
      title="Building a Modern Web Application with React and TypeScript"
      content={content}
      category="Technology"
      author={{ name: "Sarah Johnson", imageUrl: avatar }}
      readTime="8 min read"
      publishedDate="Nov 8, 2025"
      imageUrl={image}
    />
  )
}
