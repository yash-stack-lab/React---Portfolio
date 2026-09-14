import type { Experience } from "@/types";

/**
 * Education timeline — sourced verbatim from the old site's Resume section
 * (content-inventory §5).
 *
 * Spelling corrections (information-architecture §9):
 *   - "Reserach" → "Research"
 *   - "Commerece" → "Commerce"
 *   - "Saoner , Nagpur" → "Saoner, Nagpur" (extra space removed)
 *
 * Work history includes only owner-confirmed roles (content-honesty rule —
 * design-system §12). The Experience type union keeps the door open for
 * more real work entries in the future.
 */
export const experiences: Experience[] = [
  {
    kind: "work",
    role: "Software Engineer",
    organization: "Cybage Software Pvt. Ltd.",
    period: "2023 - Present",
    startYear: 2023,
    location: "Pune",
  },
  {
    kind: "education",
    degree: "Bachelor of Engineering in Computer Science and Engineering",
    institution: "S.B. Jain Institute of Technology, Management & Research, Nagpur",
    period: "2019 - 2023",
    startYear: 2019,
    endYear: 2023,
    location: "Nagpur",
  },
  {
    kind: "education",
    degree: "HSC",
    institution: "Major Hemant Jakate Institute of Science & Commerce, Nagpur",
    period: "2017 - 2019",
    startYear: 2017,
    endYear: 2019,
    location: "Nagpur",
  },
  {
    kind: "education",
    degree: "SSC",
    institution: "Saraswat Public School, Saoner, Nagpur",
    period: "2017",
    startYear: 2017,
    location: "Nagpur",
  },
];
