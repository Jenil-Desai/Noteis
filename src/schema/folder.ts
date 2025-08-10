import { z } from "zod";

export const FolderSchema = z.object({
  id: z.string(),
  name: z.string(),
  icon_name: z.string(),
  user_id: z.string(),
});

export type Folder = z.infer<typeof FolderSchema>;
