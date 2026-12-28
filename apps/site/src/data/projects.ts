/** A NorthGuild project, as the home and About pages list it. */
export interface Project {
  name: string;
  description: string;
  docsHref: string;
  githubHref: string;
}

// Descriptions are each package's own `package.json` `description`, verbatim.
export const PROJECTS: Project[] = [
  {
    name: "GMT",
    description:
      "Temporal-based date and time utilities with timezone support and polyfill integration",
    docsHref: "https://northguild.dev/gmt/",
    githubHref: "https://github.com/northguild/gmt",
  },
  {
    name: "worktree",
    description:
      "A CLI tool for managing git worktrees with enhanced workflow features",
    docsHref: "https://northguild.dev/worktree/",
    githubHref: "https://github.com/northguild/worktree",
  },
];
