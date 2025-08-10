import { invoke } from "@tauri-apps/api/core";
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";

interface AuthContextType {
  userId: string | null;
  register: (
    firstName: string,
    lastName: string,
    email: string,
    password: string,
  ) => Promise<LoginResponse>;
  login: (email: string, password: string) => Promise<LoginResponse>;
  logout: () => Promise<LoginResponse>;
  isLogged: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

interface LoginResponse {
  success: boolean;
  message: string;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [userId, setUserId] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    let response = await invoke<LoginResponse>("login", {
      email,
      password,
    });

    if (response.success) {
      setUserId(response.message);
    }
    return response;
  };

  const register = async (
    firstName: string,
    lastName: string,
    email: string,
    password: string,
  ) => {
    let response = await invoke<LoginResponse>("register", {
      firstName,
      lastName,
      email,
      password,
    });

    if (response.success) {
      setUserId(response.message);
    }
    return response;
  };

  const logout = async () => {
    const response = await invoke<LoginResponse>("log_out");
    if (response.success) {
      setUserId(null);
    }
    return response;
  };

  const isLogged = !!userId;

  async function init() {
    let response = await invoke<string>("get_user_id");
    setUserId(response);
  }

  useEffect(() => {
    init();
  }, []);

  return (
    <AuthContext.Provider value={{ userId, register, login, logout, isLogged }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
