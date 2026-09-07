import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Hey, It's Me Seej",
  EMAIL: "heyitsmeseej@gmail.com",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "Where I share the things I make and the ideas that keep me curious.",
};

export const BLOG: Metadata = {
  TITLE: "Writing",
  DESCRIPTION: "Posts about work, tools, and whatever I've been thinking about.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "Things I've built or am still building.",
};

export const SOCIALS: Socials = [
  {
    NAME: "resume",
    HREF: "https://resume.heyitsmeseej.com",
  }
];
