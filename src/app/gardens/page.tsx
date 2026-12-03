import { permanentRedirect } from "next/navigation";

/** Old address — Kilele Gardens is now Kilele Chill Spot. */
export default function GardensRedirect() {
  permanentRedirect("/chill-spot");
}
