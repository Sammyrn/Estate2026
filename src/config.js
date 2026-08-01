// Site-wide settings you're likely to tweak.
// This is the ONLY place you should need to edit your default contact number.

// Used as a fallback WhatsApp number whenever a listing has no agent
// contact set. Format: country code + number, no "+", no spaces, no leading 0
// after the country code. e.g. Nigerian number 0803 456 7890 -> "2348034567890"
export const SITE_WHATSAPP_NUMBER = "2348000000000"; // TODO: replace with your real number

export const SITE_NAME = "Bayelsa Properties";

// Fill these in with your real profile URLs. Leave any value as "" to hide
// that icon from the footer automatically.
export const SITE_SOCIALS = {
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
  whatsapp: "", // auto-generated from SITE_WHATSAPP_NUMBER below if left blank
  tiktok: "",
};
