import type { ErrorResult, OpenGraphScraperOptions, SuccessResult } from './lib/types';
/**
 * Parse provided HTML and extract Open Graph, Twitter Card, JSON-LD, and other metadata.
 * This package does not fetch websites or URLs.
 *
 * @param {OpenGraphScraperOptions} [options] - Scraper options. `html` must be provided.
 * @param {string} [options.html] - HTML string to parse; URLs are not fetched.
 * @param {boolean | OnlyGetOpenGraphInfoItem[]} [options.onlyGetOpenGraphInfo] - Set to `true` to disable all
 * fallbacks, or pass field names to disable fallbacks for only those fields.
 * @param {CustomMetaTags[]} [options.customMetaTags] - Custom metadata tags to extract.
 * @param {JSONLDOptions} [options.jsonLDOptions] - Controls logging and throwing on JSON-LD parse errors.
 * @returns Resolves with the parsed HTML and metadata; rejects rather than resolving an error result on invalid
 * input or when configured to throw on a JSON-LD parse error.
 */
declare function run(options?: OpenGraphScraperOptions): Promise<ErrorResult | SuccessResult>;
export = run;
