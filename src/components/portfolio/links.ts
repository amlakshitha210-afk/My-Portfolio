export const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#toolkit", label: "Toolkit" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Journey" },
  { href: "#contact", label: "Contact" },
] as const;

export const WHATSAPP_URL = "https://wa.me/94706307135";
export const EMAIL_URL = "mailto:amlakshitha210@gmail.com";
export const PHONE_DISPLAY = "+94 70 630 7135";
export const YOUTUBE_URL = "https://www.youtube.com/@DesignProseStudio";

export function whatsappMessage(text: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}

export const SOCIALS = [
  { label: "YouTube", href: YOUTUBE_URL },
  { label: "WhatsApp", href: WHATSAPP_URL },
  { label: "Email", href: EMAIL_URL },
  { label: "Instagram", href: "https://instagram.com/designprosestudio" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/lakshithaamarakoon" },
] as const;
