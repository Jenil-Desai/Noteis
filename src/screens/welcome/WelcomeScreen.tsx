import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";
import { useLocation } from "wouter";

export function WelcomeScreen() {
  const [_, navigate] = useLocation();
  const { isLogged } = useAuth();

  useEffect(() => {
    if (isLogged) {
      return navigate("/home");
    }
  }, [isLogged]);

  const handleGetStarted = () => {
    navigate("/login");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold">Welcome to Notesi!</h1>
      <p className="mt-3 text-lg text-gray-600">
        Your notes, organized and accessible.
      </p>
      <Button onClick={handleGetStarted}>Get Started</Button>
    </div>
  );
}
