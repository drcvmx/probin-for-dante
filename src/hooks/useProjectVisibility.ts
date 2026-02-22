import { useEffect, useMemo, useState } from "react";
import { mockDb } from "@/lib/mockDb";

type VisibilityMap = Record<string, boolean>;

export function useProjectVisibilityMap() {
  const [isLoading, setIsLoading] = useState(true);
  const [map, setMap] = useState<VisibilityMap>({});

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      setIsLoading(true);
      try {
        const { data, error } = await mockDb.getProjectVisibility();

        if (error) throw error;
        if (!isMounted) return;

        const next: VisibilityMap = {};
        for (const row of data ?? []) {
          next[row.slug] = Boolean(row.is_visible);
        }
        setMap(next);
      } catch {
        if (!isMounted) return;
        setMap({});
      } finally {
        if (!isMounted) return;
        setIsLoading(false);
      }
    };

    load();
    return () => {
      isMounted = false;
    };
  }, []);

  const isVisible = useMemo(() => {
    return (slug: string) => map[slug] !== false; // default visible
  }, [map]);

  return { map, isVisible, isLoading };
}

export function useIsProjectVisible(slug: string | undefined) {
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const run = async () => {
      if (!slug) {
        setIsVisible(true);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const { data, error } = await mockDb.getProjectVisibility();

        if (error) throw error;
        if (!isMounted) return;

        const row = data?.find(x => x.slug === slug);
        // if no row exists, default to visible
        setIsVisible(row?.is_visible !== false);
      } catch {
        if (!isMounted) return;
        setIsVisible(true);
      } finally {
        if (!isMounted) return;
        setIsLoading(false);
      }
    };
    run();
    return () => {
      isMounted = false;
    };
  }, [slug]);

  return { isVisible, isLoading };
}
