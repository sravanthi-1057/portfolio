/**
 * AUTOMATIC CERTIFICATE DISCOVERY
 * --------------------------------------------------------------------------
 * Certificates placed inside `portfolio/public/certificates/` (.png, .jpg,
 * .jpeg, .webp, .pdf) are automatically discovered at build/dev time by the
 * Vite plugin in `vite.config.js` via `virtual:certificates`.
 *
 * You do NOT need to register new certificate entries manually here.
 */
import discoveredCertificates from "virtual:certificates";

export const certificatesData = discoveredCertificates;
