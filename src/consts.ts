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
  TITLE: "Mac and iPhone Apps, Laravel & Developer Tools",
  DESCRIPTION:
    "I’m Knight, a freelance developer and indie maker in Malaysia. Explore my Mac and iPhone apps, Laravel tools, and dev logs about building with AI agents.",
};

export const LOGS: Metadata = {
  TITLE: "Dev Logs",
  DESCRIPTION: "Follow Knight’s monthly notes on building and launching apps, developer tools and web projects.",
};

export const PRODUCTS: Metadata = {
  TITLE: "Products",
  DESCRIPTION: "Explore my apps, browser extensions and developer tools.",
};

export const PRODUCT_STATUSES = ["Live", "Paused", "Archived"] as const;

export const SOCIALS: Socials = [
  {
    NAME: "GitHub",
    HREF: "https://github.com/imknight",
  },
  {
    NAME: "X",
    HREF: "https://x.com/imknight",
  },
  {
    NAME: "Bluesky",
    HREF: "https://bsky.app/profile/imknight.bsky.social",
  },
  {
    NAME: "Email",
    HREF: `mailto:${SITE.EMAIL}`,
  },
  {
    NAME: "VisualDev Studio",
    HREF: "https://visualdevstudio.com",
  },
];
