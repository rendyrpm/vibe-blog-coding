import RichEditor from '../RichEditor'

export default function RichEditorExample() {
  return (
    <RichEditor
      initialTitle="My First Blog Post"
      initialContent="Start writing your amazing story here..."
      initialCategory="Technology"
      isDraft={true}
    />
  )
}
