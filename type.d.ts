export type Message = {
  role: "user" | "assistant";
  content?: string;

  summary?: string;
  pro?: string[];
  con?: string[];
  deepDive?: string;
};