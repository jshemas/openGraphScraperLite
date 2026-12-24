import type { CheerioAPI } from 'cheerio';
import type { OpenGraphScraperOptions, OgObjectInternal } from './types';
/**
 * Populate metadata fields from HTML when the corresponding Open Graph value is missing.
 *
 * Fields listed in an `onlyGetOpenGraphInfo` array are excluded from fallback extraction.
 *
 * @param {OgObjectInternal} ogObject - Metadata collected so far
 * @param {OpenGraphScraperOptions} options - Scraper options
 * @param {CheerioAPI} $ - Cheerio instance for the parsed HTML
 * @param {string} body - HTML string, used to detect its character encoding when needed
 * @returns {OgObjectInternal} Metadata with available fallback values
 */
export declare function fallback(ogObject: OgObjectInternal, options: OpenGraphScraperOptions, $: CheerioAPI, body: string): OgObjectInternal;
export default fallback;
