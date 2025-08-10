import { useAtom } from "jotai";
import { FormDialog } from "../dialog/FormDialog";
import { newFolderDialogOpen } from "@/store";
import { FolderForm } from "./FolderForm";

export function FormDialogContainer() {
  const [folderOpen, setFolderOpen] = useAtom(newFolderDialogOpen);

  return (
    <>
      <FormDialog
        open={folderOpen}
        onOpenChange={setFolderOpen}
        title="Create New Folder"
        description="Oragnise Notes Into Folders"
      >
        <FolderForm />
      </FormDialog>
    </>
  );
}
