import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import "./EditorCodeBlock.scss";

import { NodeViewContent, NodeViewWrapper } from "@tiptap/react";

export default ({
  node: {
    attrs: { language: defaultLanguage },
  },
  updateAttributes,
  extension,
}: {
  node: any;
  updateAttributes: any;
  extension: any;
}) => (
  <NodeViewWrapper className="code-block relative">
    <div className="relative">
      <Select defaultValue={defaultLanguage}>
        <SelectTrigger
          className="z-10 absolute right-[0.5rem] top-[0.5rem]"
          size="sm"
        >
          <SelectValue placeholder="Auto" />
        </SelectTrigger>
        <SelectContent
          onChange={(event) =>
            updateAttributes({ language: event.target.value })
          }
        >
          {extension.options.lowlight
            .listLanguages()
            .map((lang: any, index: number) => (
              <SelectItem key={index} value={lang}>
                {lang}
              </SelectItem>
            ))}
        </SelectContent>
      </Select>
      <pre className="mt-8">
        <NodeViewContent as="code" />
      </pre>
    </div>
  </NodeViewWrapper>
);
