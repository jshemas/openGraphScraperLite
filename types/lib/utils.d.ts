import type { OpenGraphScraperOptions, ValidatorSettings } from './types';
export declare const defaultUrlValidatorSettings: {
    allow_fragments: boolean;
    allow_protocol_relative_urls: boolean;
    allow_query_components: boolean;
    allow_trailing_dot: boolean;
    allow_underscores: boolean;
    protocols: string[];
    require_host: boolean;
    require_port: boolean;
    require_protocol: boolean;
    require_tld: boolean;
    require_valid_protocol: boolean;
    validate_length: boolean;
};
/**
 * Checks if URL is valid
 *
 * @param {string} url - url to be checked
 * @param {ValidatorSettings} urlValidatorSettings - settings used by the URL validator
 * @returns {boolean} Whether the URL is valid
 */
export declare function isUrlValid(url: string, urlValidatorSettings: ValidatorSettings): boolean;
/**
 * Extracts the lowercase text after the final dot, stopping before a query or fragment.
 *
 * @param {string} url - URL to inspect
 * @returns {string} Extracted suffix, or an empty string when the input is empty
 */
export declare function findImageTypeFromUrl(url: string): string;
/**
 * Checks whether a file extension is one of the supported image types.
 *
 * @param {string} type - File extension to check, without a leading dot
 * @returns {boolean} Whether the extension is supported
 */
export declare function isImageTypeValid(type: string): boolean;
/**
 * Recursively removes properties whose values are `undefined`.
 *
 * Mutates and returns the input object. `null` values are preserved.
 *
 * @param {T} object - Object to clean
 * @returns {T} The same object with nested `undefined` properties removed
 */
export declare function removeNestedUndefinedValues<T extends object>(object: T): T;
/**
 * Normalizes scraper options by supplying the default for `onlyGetOpenGraphInfo`.
 *
 * @param {OpenGraphScraperOptions} ogsOptions - Options supplied by the caller
 * @returns {{ options: OpenGraphScraperOptions }} Normalized scraper options
 */
export declare function optionSetup(ogsOptions: OpenGraphScraperOptions): {
    options: OpenGraphScraperOptions;
};
/**
 * Checks that custom meta tag definitions have the required property types.
 *
 * @param {unknown} customMetaTags - Value to validate as an array of custom tag definitions
 * @returns {boolean} Whether the value has the expected shape
 */
export declare function isCustomMetaTagsValid(customMetaTags: unknown): boolean;
/**
 * Maximum accepted HTML input size, in JavaScript string characters.
 */
export declare const MAX_HTML_LENGTH: number;
/**
 * Reject HTML that is too large or has characteristics of binary data.
 *
 * @param html - HTML input to validate
 * @returns validation error, or undefined when the input looks safe
 */
export declare function validateHtmlInput(html: string): string | undefined;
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
export declare function unescapeScriptText(scriptText: string): string;
