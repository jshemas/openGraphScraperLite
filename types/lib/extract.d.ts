import type { OgObjectInternal, OpenGraphScraperOptions } from './types';
/**
 * Extract supported metadata from HTML and apply configured fallbacks.
 *
 * @param {string} body - HTML string to parse
 * @param {OpenGraphScraperOptions} options - Scraper options
 * @returns {OgObjectInternal} Extracted metadata
 */
export default function extractMetaTags(body: string, options: OpenGraphScraperOptions): OgObjectInternal;
