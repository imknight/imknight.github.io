import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "I'm Knight Dev",
  EMAIL: "knight@productizehq.com",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_WORKS_ON_HOMEPAGE: 2,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
  NUM_PRODUCTS_ON_HOMEPAGE: 5,
};

export const HOME: Metadata = {
  TITLE: "My",
  DESCRIPTION: "A Dev Log of the Maker Life.",
};

export const LOGS: Metadata = {
  TITLE: "Logs",
  DESCRIPTION: "What I have done.",
};

export const PRODUCTS: Metadata = {
  TITLE: "Products",
  DESCRIPTION: "Explore my apps, browser extensions and developer tools.",
};

export const PRODUCT_STATUSES = ["Live", "Paused", "Archived"] as const;

export const SOCIALS: Socials = [
  {
    NAME: "X",
    HREF: "https://x.com/imknight",
  },
  {
    NAME: "Bluesky",
    HREF: "https://imknight.bsky.social",
  },
];
