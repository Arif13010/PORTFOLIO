import { useCallback, useEffect, useRef, useState } from "react";
import { Project } from "./types";
import { PROJECTS, SECTIONS } from "./data";
import { SKINS, type SkinId } from "./lib/designTokens";
import { buildDeepLinkSearch, parseDeepLink } from "./lib/deepLinks";
import PortfolioUI from "./components/PortfolioUI";

const VALID_SKINS: SkinId[] = ["industrial", "hardware"];

function getInitialRouteState() {
  if (typeof window === "undefined") {
    return {
      isNotFound: false,
      project: null as Project | null,
      resumeOpen: false,
    };
  }
  const p = window.location.pathname;
  const isNotFound = p !== "/" && p !== "/index.html";
  if (isNotFound) {
    return { isNotFound: true, project: null, resumeOpen: false };
  }
  const parsed = parseDeepLink(window.location.search, window.location.hash);
  const project = parsed.projectId
    ? PROJECTS.find((item) => item.id === parsed.projectId) || null
    : null;
  const resumeOpen = !project && parsed.resumeOpen;
  return { isNotFound: false, project, resumeOpen };
}

export default function App() {
  const initialRoute = useRef(getInitialRouteState());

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
  const [selectedProject, setSelectedProject] = useState<Project | null>(
    initialRoute.current.project
  );
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(
    initialRoute.current.resumeOpen
  );
  const [isNotFound, setIsNotFound] = useState<boolean>(
    initialRoute.current.isNotFound
  );

  const activeSectionRef = useRef<string>("about");

  const syncHistory = useCallback(
    (project: Project | null, resumeOpen: boolean) => {
      if (typeof window === "undefined") return;
      const nextSearch = buildDeepLinkSearch({
        projectId: project?.id ?? null,
        resumeOpen,
      });
      const targetUrl = `${window.location.pathname}${nextSearch}`;
      const currentUrl = `${window.location.pathname}${window.location.search}`;
      if (currentUrl !== targetUrl) {
        try {
          window.history.pushState(
            { projectId: project?.id ?? null, resumeOpen },
            "",
            targetUrl
          );
        } catch {
          // Ignore history push errors in restricted contexts
        }
      }
    },
    []
  );

  useEffect(() => {
    const handleRouteSync = () => {
      const p = window.location.pathname;
      if (p !== "/" && p !== "/index.html") {
        setIsNotFound(true);
        setSelectedProject(null);
        setIsResumeOpen(false);
        return;
      }
      setIsNotFound(false);
      const parsed = parseDeepLink(window.location.search, window.location.hash);
      const project = parsed.projectId
        ? PROJECTS.find((item) => item.id === parsed.projectId) || null
        : null;
      setSelectedProject(project);
      setIsResumeOpen(!project && parsed.resumeOpen);
    };

    window.addEventListener("popstate", handleRouteSync);
    window.addEventListener("hashchange", handleRouteSync);
    return () => {
      window.removeEventListener("popstate", handleRouteSync);
      window.removeEventListener("hashchange", handleRouteSync);
    };
  }, []);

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

  const handleSelectProject = useCallback(
    (project: Project) => {
      setIsNotFound(false);
      setIsResumeOpen(false);
      setSelectedProject(project);
      syncHistory(project, false);
    },
    [syncHistory]
  );

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    syncHistory(null, false);
  }, [syncHistory]);

  const handleOpenResume = useCallback(() => {
    setIsNotFound(false);
    setSelectedProject(null);
    setIsResumeOpen(true);
    syncHistory(null, true);
  }, [syncHistory]);

  const handleCloseResume = useCallback(() => {
    setIsResumeOpen(false);
    syncHistory(selectedProject, false);
  }, [selectedProject, syncHistory]);

  const handleResetRoute = () => {
    try {
      window.history.pushState({}, "", "/");
    } catch {
      // Ignore history errors
    }
    setIsNotFound(false);
    setSelectedProject(null);
    setIsResumeOpen(false);
    setActiveSectionId("about");
  };

  return (
    <PortfolioUI
      skin={skin}
      onSelectSkin={setSkin}
      activeSectionId={activeSectionId}
      selectedProject={selectedProject}
      onCloseProject={handleCloseProject}
      onSelectProject={handleSelectProject}
      isResumeOpen={isResumeOpen}
      onOpenResume={handleOpenResume}
      onCloseResume={handleCloseResume}
      isNotFound={isNotFound}
      onResetRoute={handleResetRoute}
    />
  );
}
