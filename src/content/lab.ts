export interface LabExperiment {
  title: string;
  date: string;
  status: "in-progress" | "published" | "abandoned";
  note: string;
  links?: readonly { label: string; url: string }[];
}

export const experiments: LabExperiment[] = [];