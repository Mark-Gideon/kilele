import { permanentRedirect } from "next/navigation";

/** Old address — Kilele Systems is now Kilele Digital Solutions. */
export default function SystemsRedirect() {
  permanentRedirect("/digital-solutions");
}
