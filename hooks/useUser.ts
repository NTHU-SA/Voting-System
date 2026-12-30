import { useEffect, useState, useCallback } from "react";
import { UserData } from "@/types";

interface UseUserReturn {
  user: UserData | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Custom hook to fetch and manage current user data
 * Fetches user information from the authentication check endpoint
 */
export function useUser(): UseUserReturn {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUserData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch("/api/auth/check", {
        credentials: "include",
      });

      if (response.ok) {
        const data = await response.json();
        if (data.authenticated && data.user) {
          setUser({
            student_id: data.user.student_id,
            name: data.user.name,
            isAdmin: data.user.isAdmin,
            isRootAdmin: data.user.isRootAdmin,
          });
        } else {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error("Error fetching user data:", err);
      setError("Failed to fetch user data");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/check", {
      credentials: "include",
    })
      .then(async (response) => {
        if (cancelled) return;
        if (response.ok) {
          const data = await response.json();
          if (cancelled) return;
          if (data.authenticated && data.user) {
            setUser({
              student_id: data.user.student_id,
              name: data.user.name,
              isAdmin: data.user.isAdmin,
              isRootAdmin: data.user.isRootAdmin,
            });
          } else {
            setUser(null);
          }
        } else {
          setUser(null);
        }
        setError(null);
      })
      .catch((err) => {
        if (!cancelled) {
          console.error("Error fetching user data:", err);
          setError("Failed to fetch user data");
          setUser(null);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return {
    user,
    loading,
    error,
    refetch: fetchUserData,
  };
}
