import { useRef, useEffect } from "react";

export const useCookieRefresh = () => {
  const refreshTimeoutRef = useRef(null);

  const refreshCookie = async () => {
    try {
      await fetch("/api/refresh-cookie", { method: "POST" });
      console.log("✓ Cookie refreshed");
    } catch (error) {
      console.error("Failed to refresh cookie:", error);
    }
  };

  const scheduleRefresh = () => {
    if (refreshTimeoutRef.current) {
      clearTimeout(refreshTimeoutRef.current);
    }

    refreshTimeoutRef.current = setTimeout(refreshCookie, 1000);
  };

  useEffect(() => {
    return () => {
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
      }
    };
  }, []);

  return { scheduleRefresh, refreshCookie };
};