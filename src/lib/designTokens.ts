export type SkinId = "industrial" | "hardware" | "blueprint";

export interface SkinMeta {
  id: SkinId;
  label: string;
  themeColor: string;
}

export const SKINS: readonly SkinMeta[] = [
  { id: "industrial", label: "Industrial", themeColor: "#F2EFE9" },
  { id: "hardware", label: "Hardware", themeColor: "#0C0D0C" },
  { id: "blueprint", label: "Blueprint", themeColor: "#0A1A3A" },
] as const;

export const SPRING_TACTILE = {
  type: "spring",
  stiffness: 320,
  damping: 24,
  mass: 0.9,
} as const;
