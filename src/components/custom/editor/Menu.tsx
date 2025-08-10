import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Bold,
  Italic,
  Underline,
  Heading,
  List,
  ListOrdered,
  Quote,
  Code,
  Link as LinkIcon,
} from "lucide-react";

export default function Menu({ editor }: { editor: any }) {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState("");

  if (!editor) return null;

  const setLink = () => {
    if (url) {
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href: url })
        .run();
    }
    setOpen(false);
    setUrl("");
  };

  return (
    <div className="flex gap-2 flex-wrap">
      <Button
        variant="outline"
        size="icon"
        onClick={() => editor.chain().focus().toggleBold().run()}
        aria-label="Bold"
        className={editor.isActive("bold") ? "bg-muted" : ""}
      >
        <Bold size={18} />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        aria-label="Italic"
        className={editor.isActive("italic") ? "bg-muted" : ""}
      >
        <Italic size={18} />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        aria-label="Underline"
        className={editor.isActive("underline") ? "bg-muted" : ""}
      >
        <Underline size={18} />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        aria-label="Heading 1"
        className={editor.isActive("heading", { level: 1 }) ? "bg-muted" : ""}
      >
        <Heading size={18} />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        aria-label="Bullet List"
        className={editor.isActive("bulletList") ? "bg-muted" : ""}
      >
        <List size={18} />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        aria-label="Ordered List"
        className={editor.isActive("orderedList") ? "bg-muted" : ""}
      >
        <ListOrdered size={18} />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        aria-label="Blockquote"
        className={editor.isActive("blockquote") ? "bg-muted" : ""}
      >
        <Quote size={18} />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        aria-label="Code Block"
        className={editor.isActive("codeBlock") ? "bg-muted" : ""}
      >
        <Code size={18} />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setOpen(true)}
        aria-label="Insert Link"
      >
        <LinkIcon size={18} />
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Insert Link</DialogTitle>
          </DialogHeader>
          <input
            type="url"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full border rounded p-2 mt-2"
          />
          <DialogFooter>
            <Button onClick={setLink}>Insert</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
