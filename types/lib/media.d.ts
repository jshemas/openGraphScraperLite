import type { OgObjectInternal } from './types';
/**
 * Combines parallel media metadata fields into structured result objects.
 *
 * @param {OgObjectInternal} ogObject - Metadata containing raw media field values
 * @returns {OgObjectInternal} Metadata with image, video, player, and music values formatted
 */
export declare function mediaSetup(ogObject: OgObjectInternal): OgObjectInternal;
export default mediaSetup;
