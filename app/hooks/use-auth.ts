import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { auth, type User } from "../lib/auth";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUser = async () => {
      try {
        if (auth.isAuthenticated()) {
          const userData = await auth.getCurrentUser();
          setUser(userData);
        }
      } catch (error) {
        console.error("Failed to load user:", error);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const userData = await auth.login({ email, password });
      setUser(userData);
      toast.success("Welcome back!");
      navigate("/dashboard");
      return userData;
    } catch (error) {
      toast.error("Login failed. Please check your credentials.");
      throw error;
    }
  };

  const register = async (email: string, password: string) => {
    try {
      const userData = await auth.register({ email, password, confirmPassword: password });
      setUser(userData);
      toast.success("Account created successfully!");
      navigate("/dashboard");
      return userData;
    } catch (error) {
      toast.error("Registration failed. Please try again.");
      throw error;
    }
  };

  const logout = async () => {
    try {
      await auth.logout();
      setUser(null);
      toast.info("Logged out");
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
      // Still clear local state
      setUser(null);
      navigate("/");
    }
  };

  const hasRole = (roles: Array<"ADMIN" | "MANAGER" | "VIEWER">) => {
    if (!user) return false;
    return roles.includes(user.role);
  };

  return{
    user,
    loading,
    login,
    register,
    logout,
    hasRole,
    isAuthenticated: !!user,
  };
}