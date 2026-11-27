// Image slots for the marketing site. Every slot renders a neutral
// placeholder until `src` is filled in. To add an image: drop the file in
// /public/images and set its path here, e.g. src: "/images/home-hero.png".
// `ratio` keeps the layout stable; `hint` is the recommended size.

export type ImageSlotDef = { src?: string; alt: string; ratio: string; hint: string };

const slot = (alt: string, ratio: string, hint: string): ImageSlotDef => ({ alt, ratio, hint });

export const siteImages: Record<string, ImageSlotDef> = {
  // Home
  "home-hero": slot("Martellar platform overview", "5/4", "1200 × 960 · product screenshot"),
  "home-beginning": slot("Managing customer replies", "16/9", "1200 × 675"),
  "home-ai-email": slot("AI-personalised email reply", "16/10", "1200 × 750"),
  "home-ai-leads": slot("Leads identified from WhatsApp and SMS replies", "16/10", "1200 × 750"),
  "home-usecase-email": slot("Email enquiry answered", "16/10", "800 × 500"),
  "home-usecase-whatsapp": slot("WhatsApp interest identified", "16/10", "800 × 500"),
  "home-usecase-sms": slot("SMS response marked as lead", "16/10", "800 × 500"),

  // Channel pages
  "whatsapp-hero": slot("Bulk WhatsApp campaign", "5/4", "1200 × 960"),
  "whatsapp-ai": slot("WhatsApp lead identification", "16/9", "1400 × 790"),
  "sms-hero": slot("Bulk SMS campaign", "5/4", "1200 × 960"),
  "sms-ai": slot("SMS lead identification", "16/9", "1400 × 790"),
  "email-hero": slot("Bulk email campaign", "5/4", "1200 × 960"),
  "email-reply": slot("AI-prepared email replies", "16/9", "1400 × 790"),

  // About
  "about-story": slot("Our story", "4/3", "1200 × 900"),
  "about-vision": slot("Our vision", "16/9", "1400 × 790"),
  "about-whatsapp": slot("Bulk WhatsApp Messaging", "16/10", "800 × 500"),
  "about-sms": slot("Bulk SMS Messaging", "16/10", "800 × 500"),
  "about-email": slot("Bulk Email Messaging", "16/10", "800 × 500"),

  // Contact
  "contact-side": slot("Talk to the Martellar team", "4/3", "1000 × 750"),
};

// Industries: one thumbnail per card, keyed by position (industry-0 … industry-19).
export const industryImage = (i: number): ImageSlotDef =>
  siteImages[`industry-${i}`] ?? slot("Industry", "16/9", "800 × 450");
