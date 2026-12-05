import { expect } from 'chai';
import sinon from 'sinon';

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

const sandbox = sinon.createSandbox();

describe('return ogs', function () {
  afterEach(function () {
    sandbox.restore();
  });

  context('should be able to hit site and find OG title info', function () {
    it('with html', function () {
      return ogs({ html: basicHTML })
        .then(function (data) {
          expect(data.result.success).to.be.eql(true);
          expect(data.result.ogTitle).to.be.eql('test page');
          expect(data.html).to.be.eql(basicHTML);
        });
    });
  });

  context('should return the proper error data when the request fails', function () {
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

      expect(error?.message).to.equal('Invalid Custom Meta Tags');
    });
  });
});
