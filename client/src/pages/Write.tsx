import Header from "@/components/Header";
import RichEditor from "@/components/RichEditor";
import avatar1 from '@assets/generated_images/Author_avatar_Sarah_918181c7.png';

export default function Write() {
  const currentUser = {
    name: "Sarah Johnson",
    imageUrl: avatar1,
  };

  const handleSave = (data: { title: string; content: string; category: string; isDraft: boolean }) => {
    console.log('Saving post:', data);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentUser={currentUser} />
      <main className="flex-1">
        <RichEditor onSave={handleSave} />
      </main>
    </div>
  );
}
