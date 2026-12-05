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
 * `open-graph-scraper-lite` for scraping Open Graph and Twitter Card info off a website.
 *
 * @param {object} [options] - The options used by Open Graph Scraper
 * @param {boolean|string[]} [options.onlyGetOpenGraphInfo] - Only fetch open graph info and don't fall back on
 * anything else.
 * @param {object} [options.customMetaTags] - Here you can define custom meta tags you want to scrape.
 * @param {string} options.html - You can pass in an HTML string to run ogs on it. (use without options.url)
 * @returns {Promise} Promise Object with the Open Graph results
 */
function run(options?: OpenGraphScraperOptions): Promise<ErrorResult | SuccessResult> {
  const safeOptions = options ?? {};
  try {
    const results = setOptionsAndReturnOpenGraphResults(safeOptions);
    const returnSuccess: SuccessResult = {
      error: false,
      result: results?.ogObject ?? {},
      html: results?.html ?? '',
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
