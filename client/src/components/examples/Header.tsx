import Header from '../Header'
import avatar from '@assets/generated_images/Author_avatar_Sarah_918181c7.png'

export default function HeaderExample() {
  return (
    <div>
      <Header currentUser={{ name: "Sarah Johnson", imageUrl: avatar }} />
      <div className="p-6 text-muted-foreground">Content below header</div>
    </div>
  )
}
