/** Site name. Appended to every page title and used as `og:site_name`. */
export const SITE_NAME = "Exact Benefits";
/** Fallback meta description for pages that don't set their own. */
export const SITE_DESCRIPTION =
  "Employer Medicare benefits & transition support from Exact Benefits helps HR teams reduce healthcare costs guide employees and improve coverage at no cost";
/** Canonical origin. Resolves canonical URLs, social images, and the sitemap. */
export const SITE_URL = "https://www.exactbenefits.com";
/** BCP 47 locale tag used to format dates and numbers. */
export const SITE_LOCALE = "en-US";
/** Routes excluded from search and the sitemap. Surrounding slashes are ignored. */
export const NOINDEX_ROUTES: string[] = ["/404", "/example-components", "/education-pieces/medicare-and-preventive-services"];

/** Main phone number, shown in the nav and footer. */
export const SITE_PHONE = { label: "+1 888-893-9553", href: "tel:+18888939553" };
/** Legal entity shown in the footer copyright. */
export const SITE_LEGAL_NAME = "Exact Benefits Group, LLC";

/**
 * Where every "Schedule my call" CTA goes (D-067): the booking page, which embeds the Exact Benefits
 * Microsoft Bookings calendar. `CONTACT_HREF` is the page with the GHL contact form.
 */
export const CALL_HREF = "/book-a-call";
export const CONTACT_HREF = "/contact";
/** Exact Benefits Microsoft Bookings page, embedded on /book-a-call (tag registry: Microsoft Bookings). */
export const BOOKING_URL =
  "https://bookings.cloud.microsoft/bookwithme/user/7f4d972d037040538a12988bed01e2e6%40exactbenefitsgroup.com?anonymous&ismsaljsauthenabled=true";
