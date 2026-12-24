/**
 * Successful result returned when the supplied HTML is parsed.
 */
export interface SuccessResult {
    error: false;
    html: string;
    result: OgObject;
}
/**
 * Error shape used by the rejection error. Failed calls reject rather than resolve with this shape.
 */
export interface ErrorResult extends Error {
    error: true;
    html: undefined;
    result: OgObject;
}
export type OnlyGetOpenGraphInfoItem = 'image' | 'title' | 'description' | 'locale' | 'logo' | 'url' | 'favicon' | 'audioUrl' | 'date';
/**
 * Options for parsing an HTML string with Open Graph Scraper Lite.
 *
 * @property {string} [html] - HTML to parse. Required at runtime; this package does not fetch URLs.
 * @property {boolean | OnlyGetOpenGraphInfoItem[]} [onlyGetOpenGraphInfo] - `true` disables all fallbacks.
 * An array disables fallbacks only for the listed fields.
 * @property {CustomMetaTags[]} [customMetaTags] - Custom metadata tags to extract.
 * @property {JSONLDOptions} [jsonLDOptions] - Controls handling of JSON-LD parse errors.
 */
export interface OpenGraphScraperOptions {
    customMetaTags?: CustomMetaTags[];
    html?: string;
    onlyGetOpenGraphInfo?: boolean | OnlyGetOpenGraphInfoItem[];
    jsonLDOptions?: JSONLDOptions;
}
/**
 * URL validation settings used internally when checking fallback image URLs.
 *
 * @property allow_fragments - Whether URL fragments are allowed.
 * @property allow_protocol_relative_urls - Whether protocol-relative URLs are allowed.
 * @property allow_query_components - Whether query strings are allowed.
 * @property allow_trailing_dot - Whether a trailing dot in the host is allowed.
 * @property allow_underscores - Whether underscores in the host are allowed.
 * @property protocols - Protocols accepted when `require_valid_protocol` is enabled.
 * @property require_host - Whether a host is required.
 * @property require_port - Whether a port is required.
 * @property require_protocol - Whether a protocol is required.
 * @property require_tld - Whether a top-level domain is required.
 * @property require_valid_protocol - Whether the protocol must be listed in `protocols`.
 * @property validate_length - Whether to enforce the validator's maximum URL length.
 */
export interface ValidatorSettings {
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
}
/**
 * Controls how malformed JSON-LD script contents are handled.
 *
 * @property throwOnJSONParseError - Reject parsing when a JSON-LD script cannot be parsed.
 * @property logOnJSONParseError - Log JSON-LD parse errors to the console.
 */
export interface JSONLDOptions {
    throwOnJSONParseError?: boolean;
    logOnJSONParseError?: boolean;
}
/**
 * Describes a custom meta tag to include in the result's `customMetaTags` object.
 *
 * @property fieldName - Key to use for this value in `customMetaTags`.
 * @property multiple - Whether to collect multiple matching tags as an array.
 * @property property - Value to match against a meta tag's `name` or `property` attribute.
 */
export interface CustomMetaTags {
    fieldName: string;
    multiple: boolean;
    property: string;
}
export interface TwitterImageObject {
    alt?: string;
    height?: number | string;
    url: string;
    width?: number | string;
}
export interface TwitterPlayerObject {
    height?: number | string;
    stream?: string;
    url: string;
    width?: number | string;
}
export interface ImageObject {
    height?: number | string;
    type?: string;
    url: string;
    width?: number | string;
    alt?: string;
}
export interface VideoObject {
    height?: number | string;
    type?: string;
    url: string;
    width?: number | string;
}
export interface MusicSongObject {
    disc?: string;
    track?: number | string;
    url: string;
}
export interface OgObjectInternal {
    alAndroidAppName?: string;
    alAndroidClass?: string;
    alAndroidPackage?: string;
    alAndroidUrl?: string;
    alIosAppName?: string;
    alIosAppStoreId?: string;
    alIosUrl?: string;
    alIpadAppName?: string;
    alIpadAppStoreId?: string;
    alIpadUrl?: string;
    alIphoneAppName?: string;
    alIphoneAppStoreId?: string;
    alIphoneUrl?: string;
    alWebShouldFallback?: string;
    alWebUrl?: string;
    alWindowsAppId?: string;
    alWindowsAppName?: string;
    alWindowsPhoneAppId?: string;
    alWindowsPhoneAppName?: string;
    alWindowsPhoneUrl?: string;
    alWindowsUniversalAppId?: string;
    alWindowsUniversalAppName?: string;
    alWindowsUniversalUrl?: string;
    alWindowsUrl?: string;
    articleAuthor?: string;
    articleExpirationTime?: string;
    articleModifiedDate?: string;
    articleModifiedTime?: string;
    articlePublishedDate?: string;
    articlePublishedTime?: string;
    articlePublisher?: string;
    articleSection?: string;
    articleTag?: string[];
    author?: string;
    bookAuthor?: string;
    bookCanonicalName?: string;
    bookIsbn?: string;
    bookReleaseDate?: string;
    booksBook?: string;
    booksRatingScale?: string;
    booksRatingValue?: string;
    bookTag?: string;
    businessContactDataCountryName?: string;
    businessContactDataEmail?: string;
    businessContactDataFaxNumber?: string;
    businessContactDataLocality?: string;
    businessContactDataPhoneNumber?: string;
    businessContactDataPostalCode?: string;
    businessContactDataRegion?: string;
    businessContactDataStreetAddress?: string;
    businessContactDataWebsite?: string;
    businessHoursDay?: string;
    businessHoursEnd?: string;
    businessHoursStart?: string;
    charset?: string;
    customMetaTags?: Record<string, string | string[]>;
    dcContributor?: string;
    dcCoverage?: string;
    dcCreator?: string;
    dcDate?: string;
    dcDateCreated?: string;
    dcDateIssued?: string;
    dcDescription?: string;
    dcFormatMedia?: string;
    dcFormatSize?: string;
    dcIdentifier?: string;
    dcLanguage?: string;
    dcPublisher?: string;
    dcRelation?: string;
    dcRights?: string;
    dcSource?: string;
    dcSubject?: string;
    dcTitle?: string;
    dcType?: string;
    error?: string;
    errorDetails?: Error;
    favicon?: string;
    fbAppId?: string;
    jsonLD?: object[];
    modifiedTime?: string;
    musicAlbum?: string;
    musicAlbumDisc?: string;
    musicAlbumTrack?: string;
    musicAlbumUrl?: string;
    musicCreator?: string;
    musicDuration?: string;
    musicMusician?: string[];
    musicPlaylist?: string;
    musicRadioStation?: string;
    musicReleaseDate?: string;
    musicSong?: MusicSongObject[];
    musicSongDisc?: string[];
    musicSongProperty?: string[];
    musicSongTrack?: string[];
    musicSongUrl?: string[];
    ogArticleAuthor?: string;
    ogArticleExpirationTime?: string;
    ogArticleModifiedTime?: string;
    ogArticlePublishedTime?: string;
    ogArticlePublisher?: string;
    ogArticleSection?: string;
    ogArticleTag?: string;
    ogAudio?: string;
    ogAudioSecureURL?: string;
    ogAudioType?: string;
    ogAudioURL?: string;
    ogAvailability?: string;
    ogCountryName?: string;
    ogDate?: string;
    ogDescription?: string;
    ogDeterminer?: string;
    ogEmail?: string;
    ogEpisode?: string;
    ogFaxNumber?: string;
    ogImage?: ImageObject[];
    ogImageAlt?: string[];
    ogImageHeight?: string[];
    ogImageProperty?: string[];
    ogImageSecureURL?: string[];
    ogImageType?: string[];
    ogImageURL?: string[];
    ogImageWidth?: string[];
    ogIsbn?: string;
    ogLatitude?: string;
    ogLocale?: string;
    ogLocaleAlternate?: string[];
    ogLocality?: string;
    ogLogo?: string;
    ogLongitude?: string;
    ogMovie?: string;
    ogPhoneNumber?: string;
    ogPostalCode?: string;
    ogPriceAmount?: string;
    ogPriceCurrency?: string;
    ogProductAvailability?: string;
    ogProductCondition?: string;
    ogProductPriceAmount?: string;
    ogProductPriceCurrency?: string;
    ogProductRetailerItemId?: string;
    ogRegion?: string;
    ogSiteName?: string;
    ogStreetAddress?: string;
    ogTitle?: string;
    ogType?: string;
    ogUpc?: string;
    ogUrl?: string;
    ogVideo?: VideoObject[];
    ogVideoActor?: string;
    ogVideoActorId?: string;
    ogVideoActorRole?: string;
    ogVideoDirector?: string;
    ogVideoDuration?: string;
    ogVideoHeight?: string[];
    ogVideoOther?: string;
    ogVideoProperty?: string[];
    ogVideoReleaseDate?: string;
    ogVideoSecureURL?: string[];
    ogVideoSeries?: string;
    ogVideoTag?: string;
    ogVideoTvShow?: string;
    ogVideoType?: string[];
    ogVideoWidth?: string[];
    ogVideoWriter?: string;
    ogWebsite?: string;
    placeLocationLatitude?: string;
    placeLocationLongitude?: string;
    profileFirstName?: string;
    profileGender?: string;
    profileLastName?: string;
    profileUsername?: string;
    publishedTime?: string;
    releaseDate?: string;
    requestUrl?: string;
    restaurantContactInfoCountryName?: string;
    restaurantContactInfoEmail?: string;
    restaurantContactInfoLocality?: string;
    restaurantContactInfoPhoneNumber?: string;
    restaurantContactInfoPostalCode?: string;
    restaurantContactInfoRegion?: string;
    restaurantContactInfoStreetAddress?: string;
    restaurantContactInfoWebsite?: string;
    restaurantMenu?: string;
    restaurantRestaurant?: string;
    restaurantSection?: string;
    restaurantVariationPriceAmount?: string;
    restaurantVariationPriceCurrency?: string;
    success?: boolean;
    twitterAccount?: string;
    twitterAppIdGooglePlay?: string;
    twitterAppIdiPad?: string;
    twitterAppIdiPhone?: string;
    twitterAppNameGooglePlay?: string;
    twitterAppNameiPad?: string;
    twitterAppNameiPhone?: string;
    twitterAppUrlGooglePlay?: string;
    twitterAppUrliPad?: string;
    twitterAppUrliPhone?: string;
    twitterCard?: string;
    twitterCreator?: string;
    twitterCreatorId?: string;
    twitterDescription?: string;
    twitterImage?: TwitterImageObject[];
    twitterImageAlt?: string[];
    twitterImageHeight?: string[];
    twitterImageProperty?: string[];
    twitterImageSrc?: string[];
    twitterImageWidth?: string[];
    twitterPlayer?: TwitterPlayerObject[];
    twitterPlayerHeight?: string[];
    twitterPlayerProperty?: string[];
    twitterPlayerStream?: string[];
    twitterPlayerStreamContentType?: string;
    twitterPlayerWidth?: string[];
    twitterSite?: string;
    twitterSiteId?: string;
    twitterTitle?: string;
    twitterUrl?: string;
    updatedTime?: string;
}
export type OgObject = Omit<OgObjectInternal, 'musicSongDisc' | 'musicSongProperty' | 'musicSongTrack' | 'musicSongUrl' | 'ogImageAlt' | 'ogImageHeight' | 'ogImageProperty' | 'ogImageSecureURL' | 'ogImageType' | 'ogImageURL' | 'ogImageWidth' | 'ogVideoHeight' | 'ogVideoProperty' | 'ogVideoSecureURL' | 'ogVideoType' | 'ogVideoWidth' | 'twitterImageAlt' | 'twitterImageHeight' | 'twitterImageProperty' | 'twitterImageSrc' | 'twitterImageWidth' | 'twitterPlayerHeight' | 'twitterPlayerProperty' | 'twitterPlayerStream' | 'twitterPlayerWidth'>;
