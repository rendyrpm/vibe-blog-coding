import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Link,
  Image,
  Code,
  Heading2,
} from "lucide-react";

interface RichEditorProps {
  initialTitle?: string;
  initialContent?: string;
  initialCategory?: string;
  isDraft?: boolean;
  onSave?: (data: { title: string; content: string; category: string; isDraft: boolean }) => void;
}

export default function RichEditor({
  initialTitle = "",
  initialContent = "",
  initialCategory = "",
  isDraft = true,
  onSave,
}: RichEditorProps) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [category, setCategory] = useState(initialCategory);
  const [draft, setDraft] = useState(isDraft);

  const handleToolbarClick = (tool: string) => {
    console.log(`Toolbar action: ${tool}`);
  };

  const handleSaveDraft = () => {
    console.log('Saving draft...');
    if (onSave) {
      onSave({ title, content, category, isDraft: true });
    }
  };

  const handlePublish = () => {
    console.log('Publishing post...');
    if (onSave) {
      onSave({ title, content, category, isDraft: false });
    }
    setDraft(false);
  };

  return (
    <div className="w-full">
      <div className="sticky top-16 z-40 bg-background border-b">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Badge variant={draft ? "secondary" : "default"} data-testid="badge-status">
                {draft ? "Draft" : "Published"}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="default"
                onClick={handleSaveDraft}
                data-testid="button-save-draft"
              >
                Save Draft
              </Button>
              <Button 
                size="default"
                onClick={handlePublish}
                data-testid="button-publish"
              >
                Publish
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="space-y-6">
          <div>
            <Input
              placeholder="Article Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-4xl font-bold border-none px-0 focus-visible:ring-0 placeholder:text-muted-foreground/40"
              data-testid="input-title"
            />
          </div>

          <div>
            <Input
              placeholder="Category (e.g., Technology, Travel, Writing)"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border-none px-0 focus-visible:ring-0"
              data-testid="input-category"
            />
          </div>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleToolbarClick('bold')}
                  data-testid="button-bold"
                >
                  <Bold className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleToolbarClick('italic')}
                  data-testid="button-italic"
                >
                  <Italic className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleToolbarClick('heading')}
                  data-testid="button-heading"
                >
                  <Heading2 className="h-4 w-4" />
                </Button>
                <div className="w-px h-6 bg-border mx-1" />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleToolbarClick('bulletList')}
                  data-testid="button-bullet-list"
                >
                  <List className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleToolbarClick('orderedList')}
                  data-testid="button-ordered-list"
                >
                  <ListOrdered className="h-4 w-4" />
                </Button>
                <div className="w-px h-6 bg-border mx-1" />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleToolbarClick('link')}
                  data-testid="button-link"
                >
                  <Link className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleToolbarClick('image')}
                  data-testid="button-image"
                >
                  <Image className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleToolbarClick('code')}
                  data-testid="button-code"
                >
                  <Code className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Write your story..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[500px] resize-none border-0 focus-visible:ring-0 text-base leading-relaxed"
                data-testid="textarea-content"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
