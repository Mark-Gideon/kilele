import { site } from "@/config/site";

/** Build a wa.me link with a pre-filled message. */
export const waLink = (message: string, number: string = site.whatsapp) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export const waGeneral = (topic = "an order") => waLink(`Hello Kilele! I'd like to ask about ${topic}.`);
