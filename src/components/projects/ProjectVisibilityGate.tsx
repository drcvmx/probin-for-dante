import { ReactNode, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useIsProjectVisible } from "@/hooks/useProjectVisibility";

export default function ProjectVisibilityGate({
  slug,
  children,
}: {
  slug: string | undefined;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const { isVisible, isLoading } = useIsProjectVisible(slug);

  useEffect(() => {
    if (!isLoading && !isVisible) {
      navigate("/", { replace: true });
    }
  }, [isLoading, isVisible, navigate]);

  if (!isVisible) return null;
  return <>{children}</>;
}
