export const site = {
  name: "Yash Kashti",
  domain: "yashkashti.me",
  url: "https://yashkashti.me",
  location: "Pune, Maharashtra, India",
  /** Short-form locality for footer microcopy (§16 bottom bar). */
  locality: "Pune, IN",
  roles: ["Software Engineer", "Developer"],
  email: "yashkashti@gmail.com",
} as const;

export const socials = [
  { platform: "github", label: "GitHub", url: "https://github.com/yash-stack-lab" },
  {
    platform: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/yash-kashti-23748a202/",
  },
  { platform: "instagram", label: "Instagram", url: "https://www.instagram.com/yash_kashti" },
] as const;