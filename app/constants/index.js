import {
  send,
  shield,
  star,
} from "../assets";

import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons";

export const navLinks = [
  {
    id: "home",
    title: "Home",
  },
  {
    id: "features",
    title: "Features",
  },
  {
    id: "product",
    title: "Product",
  },
];

export const features = [
  {
    id: "feature-1",
    icon: star,
    title: "Curated insights",
    content:
      "AI-powered analysis that surfaces the most relevant financial data and market insights for your investments.",
  },
  {
    id: "feature-2",
    icon: shield,
    title: "Unbiased analysis",
    content:
      "Objective, data-driven insights without opinion. We analyze facts, not sentiment.",
  },
  {
    id: "feature-3",
    icon: send,
    title: "Export & share",
    content:
      "Download your analysis as documents to review, share, or reference anytime.",
  },
];

export const stats = [
  {
    id: "stats-1",
    title: "Companies",
    value: "4500+",
  },
  {
    id: "stats-2",
    title: "Users",
    value: "230+",
  },
  {
    id: "stats-3",
    title: "Analysis",
    value: "100+",
  },
];

export const socialMedia = [
  {
    id: "social-media-3",
    icon: faXTwitter,
    link: "https://x.com/MiyaniDishant",
  },
  {
    id: "social-media-4",
    icon: faLinkedin,
    link: "https://www.linkedin.com/in/dishantmiyani/",
  },
  {
    id: "social-media-5",
    icon: faGithub,
    link: "https://github.com/Dishant1804",
  }
];