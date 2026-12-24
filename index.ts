import setOptionsAndReturnOpenGraphResults from './lib/openGraphScraper';
import type {
  ErrorResult,
  OgObject,
  OpenGraphScraperOptions,
  SuccessResult,
} from './lib/types';

class OpenGraphScraperError extends Error implements ErrorResult {
  readonly error = true;
  readonly html = undefined;
  readonly response = undefined;
  readonly result: OgObject;

  constructor(result: OgObject) {
    super(result.error);
    this.name = 'OpenGraphScraperError';
    this.result = result;
  }
}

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
function run(options?: OpenGraphScraperOptions): Promise<ErrorResult | SuccessResult> {
  const safeOptions = options ?? {};
  try {
    const results = setOptionsAndReturnOpenGraphResults(safeOptions);
    const returnSuccess: SuccessResult = {
      error: false,
      result: results.ogObject,
      html: results.html,
    };
    return Promise.resolve(returnSuccess);
  } catch (error) {
    let exception: Error;
    if (error instanceof Error) {
      exception = error;
    } else if (typeof error === 'string') {
      exception = new Error(error);
    } else if (typeof error === 'object' && error !== null
      && 'message' in error
      && typeof error.message === 'string') {
      exception = new Error(error.message);
    } else {
      exception = new Error('Unknown error');
    }
    const returnError = new OpenGraphScraperError({
      success: false,
      error: exception.message,
      errorDetails: exception,
    });
    throw returnError;
  }
}

export = run;
