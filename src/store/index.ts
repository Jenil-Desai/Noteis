import { Folder } from "@/contexts/FolderContext";
import { atom } from "jotai";

export const newFolderDialogOpen = atom(false);
export const selectedFolderAtom = atom<Folder | null>(null);
