import styles from "./editor.module.scss";

import { CodeBlockLowlight } from "@tiptap/extension-code-block-lowlight";
import { useEditor, EditorContent, ReactNodeViewRenderer } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Menu from "./Menu";
import { all, createLowlight } from "lowlight";
import CodeBlockComponent from "./EditorCodeBlock";

export default function Editor() {
  let lowlight = createLowlight(all);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({
        openOnClick: false,
      }),
      CodeBlockLowlight.extend({
        addNodeView() {
          return ReactNodeViewRenderer(CodeBlockComponent);
        },
      }).configure({ lowlight }),
    ],
    content: "<p>Hello, start editing...</p>",
  });

  return (
    <div className="w-full h-full">
      <Menu editor={editor} />
      <div className="mt-2 border rounded bg-muted p-2 min-h-[200px]">
        <EditorContent editor={editor} className={styles.ProseMirror} />
      </div>
    </div>
  );
}
