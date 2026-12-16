export interface SiteContactConfig {
  email: string;
  phone: string;
  address: string;
}

export const DEFAULT_SITE_CONTACT: SiteContactConfig = {
  email: "oromocultural@gmail.com",
  phone: "(604) 220-1449",
  address: "3, 3025 Nanaimo Street, Vancouver, BC V5N 5W6, Canada",
};

const digits = (phone: string) => {
  const d = phone.replace(/\D/g, "");
  return d.length === 10 ? `1${d}` : d;
};

/** "(604) 220-1449" becomes "https://wa.me/16042201449" */
export const phoneToWhatsApp = (phone: string) => `https://wa.me/${digits(phone)}`;
export const phoneToTel = (phone: string) => `tel:+${digits(phone)}`;
export const mailTo = (email: string) => `mailto:${email}`;
/** Stops a postal code such as "V5N 5W6" from breaking across two lines. */
export const keepPostcode = (text: string) => text.replace(/([A-Z]\d[A-Z]) (\d[A-Z]\d)/, "$1\u00a0$2");
export const mapsUrl = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
