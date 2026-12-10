import type { Project } from "@/components/projects";

export type Mod = Project;

// TODO: replace the placeholder text below with real details for each mod.

export const FLIP_MODS: Mod[] = [
  {
    id: "flipcore",
    name: "FlipCore",
    tagline: "Short one-line summary of FlipCore.",
    description: ["Describe what FlipCore does and how it fits in with the other Flip mods."],
  },
  {
    id: "flipchat",
    name: "FlipChat",
    tagline: "Short one-line summary of FlipChat.",
    description: ["Describe what FlipChat does for players and server owners."],
  },
  {
    id: "flipinventory",
    name: "FlipInventory",
    tagline: "Short one-line summary of FlipInventory.",
    description: ["Describe what FlipInventory does for players and server owners."],
  },
  {
    id: "flipsocial",
    name: "FlipSocial",
    tagline: "Short one-line summary of FlipSocial.",
    description: ["Describe what FlipSocial does for players and server owners."],
  },
];

export const OTHER_MODS: Mod[] = [
  {
    id: "rideedit",
    name: "RideEdit",
    tagline: "Short one-line summary of RideEdit.",
    description: ["Describe what RideEdit does and who it's for."],
  },
];
