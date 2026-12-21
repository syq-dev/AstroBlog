import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Hey, It's Me Seej",
  EMAIL: "heyitsmeseej@gmail.com",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "Seej falls down science rabbit holes on YouTube and builds things to see what happens.",
};

export const VIDEOS: Metadata = {
  TITLE: "Videos",
  DESCRIPTION: "Science rabbit holes, and what happens when I try them out. I have no idea what I'm doing.",
};

export const BLOG: Metadata = {
  TITLE: "Thoughts",
  DESCRIPTION: "Posts about work, tools, and whatever I've been thinking about.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "Things I've built or am still building.",
};

export const SOCIALS: Socials = [
  {
    NAME: "youtube",
    HREF: "https://www.youtube.com/@itsmeseej",
  }
];
