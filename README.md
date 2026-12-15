# openGraphScraperLite

[![Node.js CI](https://github.com/jshemas/openGraphScraperLite/workflows/Node.js%20CI/badge.svg?branch=master)](https://github.com/jshemas/openGraphScraperLite/actions?query=branch%3Amaster)
[![Known Vulnerabilities](https://snyk.io/test/github/jshemas/openGraphScraperLite/badge.svg)](https://snyk.io/test/github/jshemas/openGraphScraperLite)

A JavaScript/TypeScript library for extracting Open Graph, Twitter Card, JSON-LD, and other metadata from HTML.

This package only parses HTML that you provide; it does not make HTTP requests. For Node.js applications that need to fetch a URL and scrape the resulting HTML, use [`open-graph-scraper`](https://github.com/jshemas/openGraphScraper).

Requires Node.js 22.19.0 or newer.

## Installation

```bash
npm install open-graph-scraper-lite
```

## Usage

```javascript
const ogs = require('open-graph-scraper-lite');

const options = {
  html: `<html><head>
  <link rel="icon" type="image/png" href="https://bar.com/foo.png" />
  <meta charset="utf-8" />
  <meta property="og:description" name="og:description" content="html description example" />
  <meta property="og:image" name="og:image" content="https://www.foo.com/bar.jpg" />
  <meta property="og:title" name="og:title" content="foobar" />
  <meta property="og:type" name="og:type" content="website" />
  </head></html>`
};
ogs(options)
  .then((data) => {
    const { result } = data;
    console.log('result:', result);
  });
```

The package also supports ES modules:

```javascript
import ogs from 'open-graph-scraper-lite';

const data = await ogs({
  html: '<html><head><meta property="og:title" content="foobar" /></head></html>',
});

console.log(data.result);
```

## Result JSON

```javascript
result: {
  ogDescription: 'html description example',
  ogTitle: 'foobar',
  ogType: 'website',
  ogImage: [ { url: 'https://www.foo.com/bar.jpg', type: 'jpg' } ],
  favicon: 'https://bar.com/foo.png',
  charset: 'utf-8',
  success: true
}
```

The resolved value contains `error: false`, `result`, and `html`. The `html` property is the original HTML string passed in the options.

## Options

| Name                 | Description                                                                                                                                                                                                 | Default | Required |
|----------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------|----------|
| `html`               | The HTML string to parse.                                                                                                                                                                                   | -       | Yes      |
| `onlyGetOpenGraphInfo` | Set to `true` to return only explicitly defined Open Graph data. Set it to an array to disable specific fallbacks, for example `['title', 'description', 'image']`. Supported array items are `image`, `title`, `description`, `locale`, `logo`, `url`, `favicon`, `audioUrl`, and `date`. | `false` | No       |
| `customMetaTags`     | Custom metadata tags to extract, each with `property`, `fieldName`, and `multiple` fields.                                                                                                                    | `[]`    | No       |
| `jsonLDOptions`      | Controls JSON-LD parse errors. Supports `throwOnJSONParseError` and `logOnJSONParseError`.                                                                                                                   | `{}`    | No       |

### JSON-LD options

By default, an invalid JSON-LD script is ignored. Use `throwOnJSONParseError` to throw the parse error, or `logOnJSONParseError` to write it to the console:

```javascript
const data = await ogs({
  html: '<html><head><script type="application/ld+json">{"@type":"Article"}</script></head></html>',
  jsonLDOptions: {
    throwOnJSONParseError: false,
    logOnJSONParseError: true,
  },
});

console.log(data.result.jsonLD);
```

### Error handling

Invalid options and JSON-LD parse errors configured with `throwOnJSONParseError` throw an `OpenGraphScraperError`:

```javascript
try {
  const data = await ogs({ html: '<html><head></head></html>' });
  console.log(data.result);
} catch (error) {
  console.error(error.name, error.message);
  console.error(error.result);
}
```

## Custom Meta Tag Example

```javascript
const ogs = require('open-graph-scraper-lite');

const options = {
  html: `<html><head>
  <link rel="icon" type="image/png" href="https://bar.com/foo.png" />
  <meta charset="utf-8" />
  <meta property="og:description" name="og:description" content="html description example" />
  <meta property="og:image" name="og:image" content="https://www.foo.com/bar.jpg" />
  <meta property="og:title" name="og:title" content="foobar" />
  <meta property="og:type" name="og:type" content="website" />
  <meta name="hostname" content="github.com">
  </head></html>`,
  customMetaTags: [{
    multiple: false, // is there more than one of these tags on a page (normally this is false)
    property: 'hostname', // meta tag name/property attribute
    fieldName: 'hostnameMetaTag', // name of the result variable
  }],
};
ogs(options)
  .then((data) => {
    const { result } = data;
    console.log('hostnameMetaTag:', result.customMetaTags.hostnameMetaTag); // hostnameMetaTag: github.com
  })
```

## Support

If open-graph-scraper helps your project, please consider [sponsoring its maintenance](https://github.com/sponsors/jshemas). Sponsorship supports dependency updates, bug fixes, compatibility testing, documentation, and improvements to the library.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

## Security

See [SECURITY.md](SECURITY.md) for security reporting instructions.
