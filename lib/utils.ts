import isUrl from './isUrl';
import type {
  OpenGraphScraperOptions,
  ValidatorSettings,
} from './types';

export const defaultUrlValidatorSettings = {
  allow_fragments: true,
  allow_protocol_relative_urls: false,
  allow_query_components: true,
  allow_trailing_dot: false,
  allow_underscores: false,
  protocols: ['http', 'https'],
  require_host: true,
  require_port: false,
  require_protocol: false,
  require_tld: true,
  require_valid_protocol: true,
  validate_length: true,
};

/**
 * Checks if URL is valid
 *
 * @param {string} url - url to be checked
 * @param {ValidatorSettings} urlValidatorSettings - settings used by the URL validator
 * @returns {boolean} Whether the URL is valid
 */
export function isUrlValid(url: string, urlValidatorSettings: ValidatorSettings): boolean {
  return typeof url === 'string' && url.length > 0 && isUrl(url, urlValidatorSettings);
}

/**
 * Extracts the lowercase text after the final dot, stopping before a query or fragment.
 *
 * @param {string} url - URL to inspect
 * @returns {string} Extracted suffix, or an empty string when the input is empty
 */
export function findImageTypeFromUrl(url: string): string {
  let type: string = url.split('.').pop() ?? '';
  [type] = type.split(/[?#]/);
  return type.toLowerCase();
}

/**
 * Checks whether a file extension is one of the supported image types.
 *
 * @param {string} type - File extension to check, without a leading dot
 * @returns {boolean} Whether the extension is supported
 */
export function isImageTypeValid(type: string): boolean {
  const validImageTypes: string[] = ['apng', 'bmp', 'gif', 'ico', 'cur', 'jpg', 'jpeg', 'jfif', 'pjpeg', 'pjp', 'png', 'svg', 'tif', 'tiff', 'webp'];
  return validImageTypes.includes(type);
}

/**
 * Recursively removes properties whose values are `undefined`.
 *
 * Mutates and returns the input object. `null` values are preserved.
 *
 * @param {T} object - Object to clean
 * @returns {T} The same object with nested `undefined` properties removed
 */
export function removeNestedUndefinedValues<T extends object>(object: T): T {
  Object.entries(object).forEach(([key, value]) => {
    if (value !== null && typeof value === 'object') removeNestedUndefinedValues(value);
    else if (value === undefined) Reflect.deleteProperty(object, key);
  });
  return object;
}

/**
 * Normalizes scraper options by supplying the default for `onlyGetOpenGraphInfo`.
 *
 * @param {OpenGraphScraperOptions} ogsOptions - Options supplied by the caller
 * @returns {{ options: OpenGraphScraperOptions }} Normalized scraper options
 */
export function optionSetup(ogsOptions: OpenGraphScraperOptions): { options: OpenGraphScraperOptions } {
  const options: OpenGraphScraperOptions = {
    onlyGetOpenGraphInfo: false,
    ...ogsOptions,
  };

  return { options };
}

/**
 * Checks that custom meta tag definitions have the required property types.
 *
 * @param {unknown} customMetaTags - Value to validate as an array of custom tag definitions
 * @returns {boolean} Whether the value has the expected shape
 */
export function isCustomMetaTagsValid(customMetaTags: unknown): boolean {
  if (!Array.isArray(customMetaTags)) return false;

  let result = true;
  customMetaTags.forEach((customMetaTag: unknown) => {
    if (typeof customMetaTag === 'object' && customMetaTag !== null) {
      if (!('fieldName' in customMetaTag) || typeof customMetaTag.fieldName !== 'string') result = false;
      if (!('multiple' in customMetaTag) || typeof customMetaTag.multiple !== 'boolean') result = false;
      if (!('property' in customMetaTag) || typeof customMetaTag.property !== 'string') result = false;
    } else {
      result = false;
    }
  });

  return result;
}

/**
 * Maximum accepted HTML input size, in JavaScript string characters.
 */
export const MAX_HTML_LENGTH = 10 * 1024 * 1024;

/**
 * Reject HTML that is too large or has characteristics of binary data.
 *
 * @param html - HTML input to validate
 * @returns validation error, or undefined when the input looks safe
 */
export function validateHtmlInput(html: string): string | undefined {
  if (html.length > MAX_HTML_LENGTH) {
    return `HTML input exceeds the ${String(MAX_HTML_LENGTH)}-character limit.`;
  }

  if (/^%PDF-/i.test(html) || html.includes('\0')) {
    return 'HTML input appears to be binary data.';
  }

  const sample = html.slice(0, Math.min(html.length, 64 * 1024));
  if (sample.length === 0) return undefined;

  let suspiciousCharacterCount = 0;
  for (let index = 0; index < sample.length; index += 1) {
    const charCode = sample.charCodeAt(index);
    if (
      (charCode < 32 && charCode !== 9 && charCode !== 10 && charCode !== 12 && charCode !== 13)
      || charCode === 127
      || charCode === 0xfffd
    ) {
      suspiciousCharacterCount += 1;
    }
  }

  if (suspiciousCharacterCount / sample.length > 0.01) {
    return 'HTML input appears to be binary data.';
  }

  return undefined;
}

/**
 * Unescape script text.
 *
 * Certain websites escape script text within script tags, which can
 * interfere with `JSON.parse()`. Therefore, we need to unescape it.
 *
 * Known good escape sequences:
 *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_escape#uhhhh
 *
 * ```js
 * JSON.parse('"\\u2611"'); // '☑'
 * ```
 *
 * Known bad escape sequences:
 *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_escape#xhh
 *
 * ```js
 * JSON.parse('"\\x26"'); // '&'
 * ```
 *
 * @param {string} scriptText - the text of the script tag
 * @returns {string} unescaped script text
 */
export function unescapeScriptText(scriptText: string) {
  // https://stackoverflow.com/a/34056693
  return scriptText.replace(/\\x([0-9a-f]{2})/ig, (_match: string, pair: string) => {
    const charCode = parseInt(pair, 16);
    if (charCode === 34) {
      return '\\"';
    }
    return String.fromCharCode(charCode);
  });
}
