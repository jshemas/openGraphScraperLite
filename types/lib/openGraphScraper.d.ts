import type { OpenGraphScraperOptions } from './types';
/**
 * Validates options and parses the supplied HTML to produce scraper results.
 *
 * @param {OpenGraphScraperOptions} ogsOptions - Scraper options, including the HTML to parse
 * @returns {{ ogObject: OgObjectInternal; response: { body: string }; html: string }} Parsed metadata and HTML
 * @throws {Error} If HTML is missing or invalid, custom meta tag definitions are malformed, or JSON-LD parsing is
 * configured to throw on invalid input
 */
export default function setOptionsAndReturnOpenGraphResults(ogsOptions: OpenGraphScraperOptions): {
    ogObject: import("./types").OgObjectInternal;
    response: {
        body: string;
    };
    html: string;
};
