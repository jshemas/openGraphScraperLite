import type { ErrorResult, OpenGraphScraperOptions, SuccessResult } from './lib/types';
/**
 * `open-graph-scraper-lite` for scraping Open Graph and Twitter Card info off a website.
 *
 * @param {object} [options] - The options used by Open Graph Scraper
 * @param {boolean|string[]} [options.onlyGetOpenGraphInfo] - Only fetch open graph info and don't fall back on
 * anything else.
 * @param {object} [options.customMetaTags] - Here you can define custom meta tags you want to scrape.
 * @param {string} options.html - You can pass in an HTML string to run ogs on it. (use without options.url)
 * @returns {Promise} Promise Object with the Open Graph results
 */
declare function run(options?: OpenGraphScraperOptions): Promise<ErrorResult | SuccessResult>;
export = run;
