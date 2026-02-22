import { useEffect, useState } from "react";
import { mockDb } from "@/lib/mockDb";

export function useIsAdmin() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const run = async () => {
      setIsLoading(true);
      try {
        const {
          data: { session },
        } = await mockDb.getSession();

        if (!session) {
          if (!isMounted) return;
          setIsAdmin(false);
          return;
        }

        const roles = await mockDb.getRoles();

        if (!isMounted) return;
        setIsAdmin(roles.admin);
      } catch {
        if (!isMounted) return;
        setIsAdmin(false);
      } finally {
        if (!isMounted) return;
        setIsLoading(false);
      }
    };

    run();

    return () => {
      isMounted = false;
    };
  }, []);

  return { isAdmin, isLoading };
}
