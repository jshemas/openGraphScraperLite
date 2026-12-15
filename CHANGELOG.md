# Change Log

## 3.0.0

- Syncing project with `open-graph-scraper`
- Supports Node22 and above going forward
- Reject oversized or binary HTML before Cheerio parsing to prevent event-loop blocking and HTML exceeding the 10 MiB limit.
- Updating dependencies

## 2.1.1

- Updating dependencies

## 2.1.0

- Sync changes from openGraphScraper
- Adding better support for cjs and esm
- Fix issue with the `charset` fallback. Replace Buffer.from with Uint8Array since body is always html
- Updating dependencies

## 2.0.0

- This library no longer does HTTP requests, it will now just pull Open Graph and Twitter Card info from HTML pass into it.

## 1.1.1

- Fixing issues with ky import

## 1.1.0

- Setting up the openGraphScraperLite repo

## 1.0.0

- First version of openGraphScraperLite!