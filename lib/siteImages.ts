// Image slots for the marketing site. Files live in /public/images (WebP).
// A slot without `src` renders a neutral placeholder that reserves the same
// space, so a missing image never breaks the layout.
// `ratio` matches the source artwork; `hint` is the recommended size for
// replacements (the current files are small, so ~2x versions would look
// sharper on high-density screens).

export type ImageSlotDef = {
  src?: string;
  alt: string;
  ratio: string;
  hint: string;
  priority?: boolean; // above-the-fold: load eagerly
};

const img = (
  name: string,
  alt: string,
  ratio: string,
  hint: string,
  priority = false,
): ImageSlotDef => ({ src: `/images/${name}.webp`, alt, ratio, hint, priority });

export const siteImages: Record<string, ImageSlotDef> = {
  // Home
  "home-hero": img("home-hero", "Sending WhatsApp, SMS and Email campaigns from one Martellar dashboard", "5/4", "1200 × 960", true),
  "home-beginning": img("home-beginning", "Customer replies arriving in the Martellar inbox", "16/9", "1200 × 675"),
  "home-ai-email": img("home-ai-email", "AI preparing a personalised reply to a customer email", "16/10", "1200 × 750"),
  "home-ai-leads": img("home-ai-leads", "Lead identification dashboard built from WhatsApp and SMS replies", "16/10", "1200 × 750"),
  "home-usecase-email": img("home-usecase-email", "A customer asking about pricing and getting a relevant answer", "16/10", "800 × 500"),
  "home-usecase-whatsapp": img("home-usecase-whatsapp", "A WhatsApp reply marked as a potential lead", "16/10", "800 × 500"),
  "home-usecase-sms": img("home-usecase-sms", "An SMS response identified as a lead", "16/10", "800 × 500"),

  // Channel pages
  "whatsapp-hero": img("whatsapp-hero", "Bulk WhatsApp messaging campaign with AI analysing responses", "5/4", "1200 × 960", true),
  "whatsapp-ai": img("whatsapp-ai", "AI-powered lead identification on WhatsApp campaign replies", "16/9", "1400 × 790"),
  "sms-hero": img("sms-hero", "Bulk SMS campaign with delivery and response tracking", "5/4", "1200 × 960", true),
  "sms-ai": img("sms-ai", "Lead identification from SMS replies", "16/9", "1400 × 790"),
  "email-hero": img("email-hero", "Bulk email inbox with an AI assistant preparing replies", "5/4", "1200 × 960", true),
  "email-reply": img("email-reply", "Incoming email replies matched with personalised responses from the business database", "16/9", "1400 × 790"),

  // About
  "about-story": img("about-story", "Martellar bringing WhatsApp, SMS and Email together with AI", "5/4", "1200 × 960"),
  "about-vision": img("about-vision", "Martellar connecting a business with its customers across channels", "16/9", "1400 × 790"),
  "about-whatsapp": img("about-whatsapp", "Bulk WhatsApp Messaging campaign dashboard", "16/10", "800 × 500"),
  "about-sms": img("about-sms", "Bulk SMS Messaging campaign dashboard", "16/10", "800 × 500"),
  "about-email": img("about-email", "Bulk Email Messaging replies dashboard", "16/10", "800 × 500"),

  // Contact
  "contact-side": img("contact-side", "A Martellar team member ready to help", "4/3", "1000 × 750"),
};

// Industries: one thumbnail per card, keyed by position in
// industriesPage.items (industry-00 … industry-19).
const industryAlts = [
  "Ecommerce and retail customers shopping online and in store",
  "Students and an advisor discussing course options",
  "A doctor speaking with patients",
  "A modern residential apartment building",
  "Travellers at an airport check-in desk",
  "Chefs in a restaurant kitchen",
  "People training in a fitness studio",
  "A beauty consultant advising a customer on skincare",
  "Technicians in an automotive service centre",
  "Professional services consultants in a meeting",
  "Staff in a manufacturing and distribution warehouse",
  "Event crew setting up a stage",
  "A banking advisor meeting clients",
  "An insurance agent speaking with a family",
  "A recruiter interviewing a candidate",
  "An IT and software team at work",
  "A jewellery showroom display",
  "Logistics port, truck and air freight",
  "A technician carrying out a home service repair",
  "A trainer teaching a coaching class",
];

export const industryImage = (i: number): ImageSlotDef => ({
  src: `/images/industry-${String(i).padStart(2, "0")}.webp`,
  alt: industryAlts[i] ?? "Industry",
  ratio: "16/9",
  hint: "800 × 450",
});
