import extractMetaTags from './extract';
import {
  isCustomMetaTagsValid,
  optionSetup,
  validateHtmlInput,
} from './utils';
import type { OpenGraphScraperOptions } from './types';

/**
 * Validates options and parses the supplied HTML to produce scraper results.
 *
 * @param {OpenGraphScraperOptions} ogsOptions - Scraper options, including the HTML to parse
 * @returns {{ ogObject: OgObjectInternal; response: { body: string }; html: string }} Parsed metadata and HTML
 * @throws {Error} If HTML is missing or invalid, custom meta tag definitions are malformed, or JSON-LD parsing is
 * configured to throw on invalid input
 */
export default function setOptionsAndReturnOpenGraphResults(ogsOptions: OpenGraphScraperOptions) {
  const { options } = optionSetup(ogsOptions);

  if (!options.html) throw new Error('Must pass in `html` option.');

  const htmlValidationError = validateHtmlInput(options.html);
  if (htmlValidationError) throw new Error(htmlValidationError);

  if (!isCustomMetaTagsValid(options.customMetaTags ?? [])) throw new Error('Invalid Custom Meta Tags');

  const ogObject = extractMetaTags(options.html, options);
  ogObject.success = true;
  return { ogObject, response: { body: options.html }, html: options.html };
}
