import UserAvatar from '../UserAvatar'
import avatar1 from '@assets/generated_images/Author_avatar_Sarah_918181c7.png'

export default function UserAvatarExample() {
  return (
    <div className="flex items-center gap-4 p-4">
      <UserAvatar name="Sarah Johnson" imageUrl={avatar1} size="sm" />
      <UserAvatar name="Sarah Johnson" imageUrl={avatar1} size="md" />
      <UserAvatar name="Sarah Johnson" imageUrl={avatar1} size="lg" />
      <UserAvatar name="Alex Smith" size="md" />
    </div>
  )
}
