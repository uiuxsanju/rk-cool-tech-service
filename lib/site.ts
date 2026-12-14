export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://acservicevizag.in").replace(/\/$/, "");
export const GSC_VERIFICATION = process.env.NEXT_PUBLIC_GSC_VERIFICATION || "";

export const BUSINESS = {
  name: "RK Cool Tech Service",
  legalName: "RK COOL TECH SERVICE",
  owner: "K. Ramprasad",
  phoneDisplay: "+91 90006 26018",
  phoneShort: "90006 26018",
  tel: "+919000626018",
  wa: "919000626018",
  email: "acservicevizag.in@gmail.com",
  street: "Gopalapatnam",
  area: "Gopalapatnam",
  postalCode: "530027",
  city: "Visakhapatnam",
  region: "Andhra Pradesh",
  country: "IN",
  tagline: "One Call for All Electrical Repairs.",
} as const;

/** Home-based service-area business: only the locality is public, no street address. */
export const MAPS_HREF = "https://www.google.com/maps/search/?api=1&query=Gopalapatnam+Visakhapatnam";

export const MAIL_HREF = "mailto:acservicevizag.in@gmail.com";
export const TEL_HREF = `tel:${BUSINESS.tel}`;

export const waHref = (message = "Hi RK Cool Tech Service, I would like to book a service in Vizag.\nService needed: \nMy area: ") =>
  `https://wa.me/${BUSINESS.wa}?text=${encodeURIComponent(message)}`;

export const absoluteUrl = (path = "/") => `${SITE_URL}${path}`;

export const servicePath = (slug: string) => `/${slug}/`;
