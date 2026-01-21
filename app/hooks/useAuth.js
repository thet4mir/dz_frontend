import { useState } from "react";

export const useAuth = () => {
  const [authenticated, setAuthenticated] = useState(null);

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/check-auth", { credentials: "include" });
      const data = await res.json();
      setAuthenticated(data.authenticated);
    } catch (error) {
      console.error("Auth check failed:", error);
      setAuthenticated(false);
    }
  };

  const login = async (name, phone) => {
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone }),
      });

      const data = await res.json();

      if (res.ok) {
        return true;
      } else {
        throw new Error(data.error || "Login failed");
      }
    } catch (error) {
      console.error("Login failed:", error);
      return false;
    }
  };

  return { authenticated, checkAuth, login };
};