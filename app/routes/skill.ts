import { text } from "~/markdown";
import { skill } from "~/markdown/skill";

export const loader = () => text(skill(), "text/markdown");
