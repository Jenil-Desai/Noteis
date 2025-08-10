import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { invoke } from "@tauri-apps/api/core";
import { useAuth } from "./AuthContext";

export type Folder = {
  id: string;
  name: string;
  icon_name: string;
  user_id: string;
};

type FolderContextType = {
  folders: Folder[];
  loading: boolean;
  error: string | null;
  getFolders: (userId: string) => Promise<void>;
  addFolder: (name: string, iconName: string, userId: string) => Promise<void>;
};

const FolderContext = createContext<FolderContextType | undefined>(undefined);

export const useFolder = () => {
  const ctx = useContext(FolderContext);
  if (!ctx)
    throw new Error("useFolderContext must be used within FolderProvider");
  return ctx;
};

export const FolderProvider = ({ children }: { children: ReactNode }) => {
  const { userId } = useAuth();
  const [folders, setFolders] = useState<Folder[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getFolders = async (userId: string) => {
    setLoading(true);
    setError(null);
    try {
      const resp = await invoke<{ success: boolean; message: string }>(
        "get_folders",
        { userId },
      );
      if (resp.success) {
        const data: Folder[] = JSON.parse(resp.message);

        setFolders(data);
      } else {
        setError(resp.message);
      }
    } catch (e: any) {
      setError(e.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const addFolder = async (name: string, iconName: string, userId: string) => {
    setLoading(true);
    setError(null);
    try {
      const resp = await invoke<{ success: boolean; message: string }>(
        "create_folder",
        {
          name,
          iconName,
          userId,
        },
      );
      if (resp.success) {
        await getFolders(userId); // Refresh list
      } else {
        setError(resp.message);
      }
    } catch (e: any) {
      setError(e.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      getFolders(userId);
    }
  }, [userId]);

  return (
    <FolderContext.Provider
      value={{ folders, loading, error, getFolders, addFolder }}
    >
      {children}
    </FolderContext.Provider>
  );
};
