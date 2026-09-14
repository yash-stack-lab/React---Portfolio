import type { Certification } from "@/types";

/**
 * Certifications — sourced from the old site's image gallery
 * (content-inventory §12).
 *
 * Titles and issuers are derived from descriptive filenames; the page
 * itself shows only the images with no accompanying text. Dates and
 * credential URLs are absent and marked accordingly.
 *
 * Images are Vite-imported from the repo's `assets/img/` directory
 * (the old site's asset location). They render as thumbnail cards
 * on the Experience page.
 */

import sqlHackerRankImg from "../../assets/img/SQL HackerRank Intermediate.webp";
import pythonSpokenTutorialImg from "../../assets/img/Python Spoken Tutorial.webp";
import spokenTutorialImg from "../../assets/img/spoken_tut.webp";
import pythonDatacampImg from "../../assets/img/Python Intermediate Datacamp.webp";

export const certifications: Certification[] = [
  {
    title: "SQL (Intermediate)",
    issuer: "HackerRank",
    media: {
      src: sqlHackerRankImg,
      alt: "SQL (Intermediate) HackerRank certificate",
      kind: "certificate",
    },
  },
  {
    title: "Python",
    issuer: "Spoken Tutorial (IIT Bombay)",
    media: {
      src: pythonSpokenTutorialImg,
      alt: "Python Spoken Tutorial certificate",
      kind: "certificate",
    },
  },
  {
    title: "Python (Spoken Tutorial)",
    issuer: "IIT Bombay",
    media: {
      src: spokenTutorialImg,
      alt: "Python Spoken Tutorial certificate (module unspecified)",
      kind: "certificate",
    },
  },
  {
    title: "Python Intermediate",
    issuer: "DataCamp",
    media: {
      src: pythonDatacampImg,
      alt: "Python Intermediate DataCamp certificate",
      kind: "certificate",
    },
  },
];
