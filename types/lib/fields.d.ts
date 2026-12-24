import type { OgObjectInternal } from './types';
type Fields = {
    multiple: boolean;
    property: string;
    fieldName: keyof OgObjectInternal;
}[];
/**
 * Meta tag names recognized by the extractor and their corresponding result fields.
 *
 * @returns {Fields} Supported meta tag definitions
 */
declare const fields: Fields;
export default fields;
