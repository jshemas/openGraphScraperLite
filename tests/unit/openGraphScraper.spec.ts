import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import ogs from '../../index';
import setOptionsAndReturnOpenGraphResults from '../../lib/openGraphScraper';

const basicHTML = `
  <html>
    <head>
      <meta charset="utf-8">
      <meta property="og:description" content="test description">
      <meta property="og:title" content="test page">
      <meta property="foo" content="bar">
    </head>
    <body>
      <h1>hello test page</h1>
      <img width="360" src="test.png" alt="test">
      <img width="360" alt="test2">
    </body>
  </html>`;

const multipleImageHTML = `
  <html>
    <head>
      <title>test page</title>
      <meta property="og:image" content="test1.png">
      <meta property="og:image" content="test2.png">
    </head>
    <body>
      <h1>hello test page</h1>
    </body>
  </html>`;

const metaDescriptionHTML = `
  <html>
    <head>
      <title>test page</title>
      <meta name="description" content="test description from meta">
    </head>
    <body>
      <h1>hello test page</h1>
    </body>
  </html>`;

const encodingHTML = `
  <html>
    <head>
      <title>тестовая страница</title>
      <meta property="og:description" content="привет тестовая страница<">
    </head>
    <body>
      <h1>привет тестовая страница<</h1>
    </body>
  </html>`;

describe('return ogs', function () {
  describe('should be able to hit site and find OG title info', function () {
    it('with html', function () {
      return ogs({ html: basicHTML })
        .then(function (data) {
          assert.deepStrictEqual(data.result.success, true);
          assert.deepStrictEqual(data.result.ogTitle, 'test page');
          assert.deepStrictEqual(data.html, basicHTML);
        });
    });

    it('with encoding set to null (this has been deprecated, but should still work)', function () {
      return ogs({ html: encodingHTML })
        .then(function (data) {
          assert.deepStrictEqual(data.result.success, true);
          assert.deepStrictEqual(data.result.charset, 'UTF-8');
          assert.deepStrictEqual(data.result.ogTitle, 'тестовая страница');
          assert.deepStrictEqual(data.result.ogDescription, 'привет тестовая страница<');
          assert.deepStrictEqual(data.html, encodingHTML);
        });
    });

    it('when there is more then one image', function () {
      return ogs({ html: multipleImageHTML })
        .then(function (data) {
          assert.deepStrictEqual(data.result.success, true);
          assert.deepStrictEqual(data.result.ogTitle, 'test page');
          assert.deepStrictEqual(data.result.ogImage, [{
            url: 'test1.png',
            type: 'png',
          }, {
            url: 'test2.png',
            type: 'png',
          }]);
          assert.deepStrictEqual(data.html, multipleImageHTML);
        });
    });

    it('when meta description exist while og description does not', function () {
      return ogs({ html: metaDescriptionHTML })
        .then(function (data) {
          assert.deepStrictEqual(data.result.success, true);
          assert.deepStrictEqual(data.result.ogTitle, 'test page');
          assert.deepStrictEqual(data.result.ogDescription, 'test description from meta');
          assert.deepStrictEqual(data.html, metaDescriptionHTML);
        });
    });

    it('using onlyGetOpenGraphInfo', function () {
      return ogs({ html: metaDescriptionHTML, onlyGetOpenGraphInfo: true })
        .then(function (data) {
          assert.deepStrictEqual(data.result.success, true);
          assert.deepStrictEqual(data.result.ogTitle, undefined);
          assert.deepStrictEqual(data.result.ogDescription, undefined);
          assert.deepStrictEqual(data.html, metaDescriptionHTML);
        });
    });

    it('when there is a og:image:secure_url tag', function () {
      const secureUrlHTML = `
        <html>
          <head>
            <meta property="og:image:secure_url" content="test1.png">
          </head>
          <body></body>
        </html>`;

      return ogs({ html: secureUrlHTML })
        .then(function (data) {
          assert.deepStrictEqual(data.result.success, true);
          assert.deepStrictEqual(data.result.ogImage, [{
            url: 'test1.png', type: 'png',
          }]);
          assert.deepStrictEqual(data.html, secureUrlHTML);
        });
    });

    it('when there is a meta property tag but it has no content', function () {
      const missingContentHTML = `
        <html>
          <head>
            <meta property="og:title">
          </head>
        </html>`;

      return ogs({ html: missingContentHTML })
        .then(function (data) {
          assert.deepStrictEqual(data.result.success, true);
          assert.ok(data.result.ogTitle == null);
          assert.deepStrictEqual(data.html, missingContentHTML);
        });
    });

    it('when there is a og:image:url tag', function () {
      const secureUrlHTML = `
        <html>
          <head>
            <meta property="og:image:url" content="test1.png">
          </head>
          <body></body>
        </html>`;

      return ogs({ html: secureUrlHTML })
        .then(function (data) {
          assert.deepStrictEqual(data.result.success, true);
          assert.deepStrictEqual(data.result.ogImage, [{
            url: 'test1.png', type: 'png',
          }]);
          assert.deepStrictEqual(data.html, secureUrlHTML);
        });
    });

    it('when passing in a custom tag', function () {
      return ogs({
        html: basicHTML,
        customMetaTags: [{
          multiple: false,
          property: 'foo',
          fieldName: 'fooTag',
        }, {
          multiple: false,
          property: 'bar',
          fieldName: 'barTag',
        }],
      })
        .then(function (data) {
          assert.deepStrictEqual(data.result.success, true);
          assert.deepStrictEqual(data.result.customMetaTags?.fooTag, 'bar');
          assert.deepStrictEqual(data.result.ogTitle, 'test page');
          assert.deepStrictEqual(data.html, basicHTML);
        });
    });

    it('when passing in a custom tag and nothing is found', function () {
      return ogs({
        html: basicHTML,
        customMetaTags: [{
          multiple: false,
          property: 'bar',
          fieldName: 'barTag',
        }],
      })
        .then(function (data) {
          assert.deepStrictEqual(data.result.success, true);
          assert.strictEqual(data.result.customMetaTags, undefined);
          assert.deepStrictEqual(data.result.ogTitle, 'test page');
          assert.deepStrictEqual(data.html, basicHTML);
        });
    });
  });

  describe('should return the proper error data when the request fails', function () {
    it('rejects binary PDF input before parsing', async function () {
      const pdfBuffer = Buffer.alloc(100 * 1024);
      pdfBuffer.write('%PDF-1.4\n', 0);
      for (let index = 10; index < pdfBuffer.length; index += 1) {
        pdfBuffer[index] = Math.floor(Math.random() * 256);
      }

      try {
        await ogs({ html: pdfBuffer.toString('utf8') });
        assert.deepStrictEqual('', 'this should not happen');
      } catch (data) {
        assert.deepStrictEqual(data.error, true);
        assert.deepStrictEqual(data.result.success, false);
        assert.deepStrictEqual(data.result.error, 'HTML input appears to be binary data.');
      }
    });

    it('rejects HTML input larger than the size limit', async function () {
      const html = ' '.repeat(10 * 1024 * 1024 + 1);

      try {
        await ogs({ html });
        assert.deepStrictEqual('', 'this should not happen');
      } catch (data) {
        assert.deepStrictEqual(data.error, true);
        assert.deepStrictEqual(data.result.success, false);
        assert.deepStrictEqual(data.result.error, 'HTML input exceeds the 10485760-character limit.');
      }
    });

    it('when trying to pass in empty html', async function () {
      try {
        await ogs({ html: '' });
        assert.deepStrictEqual('', 'this should not happen');
      } catch (data) {
        assert.deepStrictEqual(data.error, true);
        assert.deepStrictEqual(data.result.success, false);
        assert.deepStrictEqual(data.result.error, 'Must pass in `html` option.');
        assert.deepStrictEqual(data.result.errorDetails.toString(), 'Error: Must pass in `html` option.');
        assert.deepStrictEqual(data.response, undefined);
      };
    });

    it('rejects invalid custom meta tags', async function () {
      let error: Error | undefined;
      try {
        await setOptionsAndReturnOpenGraphResults({
          html: '<html></html>',
          customMetaTags: [{} as never],
        });
      } catch (caught) {
        error = caught as Error;
      }

      assert.strictEqual(error?.message, 'Invalid Custom Meta Tags');
    });
  });
});
