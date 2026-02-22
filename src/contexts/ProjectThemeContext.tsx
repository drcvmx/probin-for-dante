import { createContext, useContext, ReactNode, useMemo } from "react";
import { ProjectTheme } from "@/data/projects";

interface ProjectThemeContextType {
  theme: ProjectTheme | null;
  applyTheme: () => React.CSSProperties;
}

const defaultTheme: ProjectTheme = {
  primary: "217 91% 60%",
  primaryForeground: "0 0% 100%",
  accent: "45 93% 58%",
  gradient: "linear-gradient(135deg, hsl(222 62% 22% / 0.85), hsl(217 91% 40% / 0.7))",
};

const ProjectThemeContext = createContext<ProjectThemeContextType>({
  theme: null,
  applyTheme: () => ({}),
});

export const useProjectTheme = () => useContext(ProjectThemeContext);

interface ProjectThemeProviderProps {
  theme?: ProjectTheme | null;
  children: ReactNode;
}

export const ProjectThemeProvider = ({ theme, children }: ProjectThemeProviderProps) => {
  const activeTheme = theme || defaultTheme;

  const value = useMemo(
    () => ({
      theme: activeTheme,
      applyTheme: () => ({
        "--project-primary": activeTheme.primary,
        "--project-primary-foreground": activeTheme.primaryForeground,
        "--project-accent": activeTheme.accent,
        "--project-gradient": activeTheme.gradient,
      } as React.CSSProperties),
    }),
    [activeTheme]
  );

  return (
    <ProjectThemeContext.Provider value={value}>
      <div
        style={{
          "--project-primary": activeTheme.primary,
          "--project-primary-foreground": activeTheme.primaryForeground,
          "--project-accent": activeTheme.accent,
          "--project-gradient": activeTheme.gradient,
        } as React.CSSProperties}
      >
        {children}
      </div>
    </ProjectThemeContext.Provider>
  );
};
