import { useEffect, useRef, useState } from "react";
import { Project } from "./types";
import { SECTIONS } from "./data";
import { SKINS, type SkinId } from "./lib/designTokens";
import PortfolioUI from "./components/PortfolioUI";

const VALID_SKINS: SkinId[] = ["industrial", "hardware", "blueprint"];

export default function App() {
  const [skin, setSkin] = useState<SkinId>(() => {
    try {
      const saved = window.localStorage.getItem("portfolio-skin");
      if (saved && VALID_SKINS.includes(saved as SkinId)) {
        return saved as SkinId;
      }
    } catch {
      // Ignore storage read errors
    }
    return "industrial";
  });

  const [activeSectionId, setActiveSectionId] = useState<string>("about");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isNotFound, setIsNotFound] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const p = window.location.pathname;
    return p !== "/" && p !== "/index.html";
  });

  const activeSectionRef = useRef<string>("about");

  useEffect(() => {
    document.documentElement.setAttribute("data-skin", skin);
    const meta = SKINS.find((s) => s.id === skin);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta && meta) {
      themeMeta.setAttribute("content", meta.themeColor);
    }
    try {
      window.localStorage.setItem("portfolio-skin", skin);
    } catch {
      // Ignore storage write errors
    }
  }, [skin]);

  useEffect(() => {
    if (isNotFound) return;

    const sectionIds = SECTIONS.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }

        // If scrolled to the very bottom, lock Contact as active
        const atBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 48;
        if (atBottom && activeSectionRef.current !== "contact") {
          activeSectionRef.current = "contact";
          setActiveSectionId("contact");
          return;
        }

        let bestId = activeSectionRef.current;
        let bestRatio = 0;
        for (const id of sectionIds) {
          const r = ratios.get(id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            bestId = id;
          }
        }
        if (bestRatio > 0 && bestId !== activeSectionRef.current) {
          activeSectionRef.current = bestId;
          setActiveSectionId(bestId);
        }
      },
      {
        rootMargin: "-15% 0px -25% 0px",
        threshold: [0, 0.15, 0.3, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isNotFound]);

  const handleResetRoute = () => {
    try {
      window.history.pushState({}, "", "/");
    } catch {
      // Ignore history errors
    }
    setIsNotFound(false);
    setActiveSectionId("about");
  };

  return (
    <PortfolioUI
      skin={skin}
      onSelectSkin={setSkin}
      activeSectionId={activeSectionId}
      selectedProject={selectedProject}
      onCloseProject={() => setSelectedProject(null)}
      onSelectProject={(project) => setSelectedProject(project)}
      isResumeOpen={isResumeOpen}
      onOpenResume={() => setIsResumeOpen(true)}
      onCloseResume={() => setIsResumeOpen(false)}
      isNotFound={isNotFound}
      onResetRoute={handleResetRoute}
    />
  );
}
