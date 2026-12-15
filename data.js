// ============================================================
//  EDIT THIS FILE — it's the only one you need to touch.
//  Add, remove or change entries, then refresh index.html.
// ============================================================

window.HOME = {
  owner: "Your Name",
  tagline: "What I'm building, and the AI agents helping me build it.",

  // status options: "active", "paused", "idea", "shipped"
  projects: [
    {
      name: "Example Project One",
      summary: "One sentence on what this is and who it's for.",
      status: "active",
      stack: ["React", "Node"],
      links: [
        { label: "Live site", url: "https://example.com" },
        { label: "Repo", url: "https://github.com/" }
      ],
      agents: ["Claude"],            // names must match agents below
      updated: "2026-12-01",
      next: "Finish the signup flow"
    },
    {
      name: "Example Project Two",
      summary: "A side project that's waiting for free time.",
      status: "paused",
      stack: ["Python"],
      links: [{ label: "Notes", url: "https://example.com/notes" }],
      agents: ["Claude", "Copilot"],
      updated: "2026-10-12",
      next: "Decide whether to rewrite in TypeScript"
    },
    {
      name: "Example Project Three",
      summary: "Something that's out in the world.",
      status: "shipped",
      stack: ["HTML", "CSS"],
      links: [{ label: "Live site", url: "https://example.com" }],
      agents: [],
      updated: "2026-08-30",
      next: ""
    },
    {
      name: "Example Idea",
      summary: "Not started yet. Parked here so it doesn't get lost.",
      status: "idea",
      stack: [],
      links: [],
      agents: [],
      updated: "2026-12-10",
      next: "Sketch the first screen"
    }
  ],

  agents: [
    {
      name: "Claude",
      maker: "Anthropic",
      role: "Writing, research, coding help",
      useFor: "Drafting, debugging, planning, long documents",
      url: "https://claude.ai"
    },
    {
      name: "Copilot",
      maker: "GitHub",
      role: "In-editor code completion",
      useFor: "Boilerplate and quick refactors",
      url: "https://github.com/features/copilot"
    },
    {
      name: "Your Next Agent",
      maker: "Who makes it",
      role: "What it does for you",
      useFor: "When you reach for it",
      url: ""
    }
  ]
};
