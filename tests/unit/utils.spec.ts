import { expect } from 'chai';

import {
  defaultUrlValidatorSettings as defaultSettings,
  findImageTypeFromUrl,
  isCustomMetaTagsValid,
  isImageTypeValid,
  isUrlValid,
  optionSetup,
  removeNestedUndefinedValues,
  unescapeScriptText,
} from '../../lib/utils';

describe('utils', function () {
  describe('isUrlValid', function () {
    it('returns true for a valid URL', function () {
      expect(isUrlValid('https://example.com', defaultSettings)).to.eql(true);
    });

    it('returns false for an empty or invalid URL', function () {
      expect(isUrlValid('', defaultSettings)).to.eql(false);
      expect(isUrlValid('not a URL', defaultSettings)).to.eql(false);
    });

    it('returns false when the value is not a string', function () {
      // @ts-ignore
      expect(isUrlValid(null, defaultSettings)).to.eql(false);
    });
  });

  describe('findImageTypeFromUrl', function () {
    it('foobar.com/image.png?test=true', function () {
      const type = findImageTypeFromUrl('foobar.com/image.png?test=true');
      expect(type).to.eql('png');
    });

    it('foobar.com/image.png', function () {
      const type = findImageTypeFromUrl('foobar.com/image.png');
      expect(type).to.eql('png');
    });

    it('image.png', function () {
      const type = findImageTypeFromUrl('image.png');
      expect(type).to.eql('png');
    });

    it('image', function () {
      const type = findImageTypeFromUrl('image');
      expect(type).to.eql('image');
    });

    it('empty string', function () {
      const type = findImageTypeFromUrl('');
      expect(type).to.eql('');
    });

    it('normalizes case and ignores URL fragments', function () {
      expect(findImageTypeFromUrl('https://example.com/image.PNG#preview')).to.eql('png');
    });
  });

  describe('isImageTypeValid', function () {
    it('when type is png', function () {
      const valid = isImageTypeValid('png');
      expect(valid).to.eql(true);
    });

    it('when type is foo', function () {
      const valid = isImageTypeValid('foo');
      expect(valid).to.eql(false);
    });
  });

  describe('removeNestedUndefinedValues', function () {
    it('when there is no undef values', function () {
      const object = removeNestedUndefinedValues({ one: 1 });
      expect(object).to.eql({ one: 1 });
    });

    it('when there is undef values', function () {
      const object = removeNestedUndefinedValues({ one: 1, two: undefined });
      expect(object).to.eql({ one: 1 });
    });

    it('when there is a nested undef value', function () {
      const object = removeNestedUndefinedValues({ one: 1, two: { three: undefined } });
      expect(object).to.eql({ one: 1, two: {} });
    });
  });

  describe('optionSetup', function () {
    it('when passing nothing into optionSetup', function () {
      const { options } = optionSetup({});
      expect(options).to.eql({ onlyGetOpenGraphInfo: false });
    });

    it('when passing onlyGetOpenGraphInfo into optionSetup', function () {
      const { options } = optionSetup({ onlyGetOpenGraphInfo: true });
      expect(options).to.eql({ onlyGetOpenGraphInfo: true });
    });
  });

  describe('isCustomMetaTagsValid', function () {
    it('when passing a non-array into isCustomMetaTagsValid', function () {
      // @ts-ignore
      const response = isCustomMetaTagsValid({});
      expect(response).to.eql(false);
    });

    it('when passing a valid custom tag into isCustomMetaTagsValid', function () {
      const response = isCustomMetaTagsValid([{
        multiple: false,
        property: 'foo',
        fieldName: 'fooTag',
      }]);
      expect(response).to.eql(true);
    });

    it('when passing an empty array into isCustomMetaTagsValid', function () {
      const response = isCustomMetaTagsValid([]);
      expect(response).to.eql(true);
    });

    it('rejects null custom tags without throwing', function () {
      // @ts-ignore
      const response = isCustomMetaTagsValid([null]);
      expect(response).to.eql(false);
    });

    it('when passing a custom tag missing property into isCustomMetaTagsValid', function () {
      // @ts-ignore
      const response = isCustomMetaTagsValid([{
        multiple: false,
        fieldName: 'fooTag',
      }]);
      expect(response).to.eql(false);
    });

    it('when passing a custom tag invalid property into isCustomMetaTagsValid', function () {
      const response = isCustomMetaTagsValid([{
        multiple: false,
        property: 'foo',
        // @ts-ignore
        fieldName: true,
      }]);
      expect(response).to.eql(false);
    });

    it('when passing a custom tag missing multiple into isCustomMetaTagsValid', function () {
      // @ts-ignore
      const response = isCustomMetaTagsValid([{
        property: 'foo',
        fieldName: 'fooTag',
      }]);
      expect(response).to.eql(false);
    });

    it('when passing a custom tag with invalid multiple and property types into isCustomMetaTagsValid', function () {
      const response = isCustomMetaTagsValid([{
        // @ts-ignore
        multiple: 'false',
        // @ts-ignore
        property: true,
        fieldName: 'fooTag',
      }]);
      expect(response).to.eql(false);
    });

    it('when passing a valid and invalid custom tag into isCustomMetaTagsValid', function () {
      // @ts-ignore
      const response = isCustomMetaTagsValid([{
        multiple: false,
        property: 'foo',
      }, {
        multiple: false,
        property: 'foo',
        fieldName: 'fooTag',
      }]);
      expect(response).to.eql(false);
    });

    it('when passing a invalid array into isCustomMetaTagsValid', function () {
      // @ts-ignore
      const response = isCustomMetaTagsValid(['foo', 'bar']);
      expect(response).to.eql(false);
    });
  });

  describe('unescapeScriptText', function () {
    it('is needed because `JSON.parse()` is not able to parse string with \\xHH', function () {
      expect(JSON.parse('"\\u2611"')).to.eql('☑');
      expect(() => {
        JSON.parse('"\\x26"');
      }).to.throw(SyntaxError);
    });

    it('should unescape script text', function () {
      expect(unescapeScriptText('"\\x27"')).to.eql('"\'"');
      expect(unescapeScriptText('"\\x26"')).to.eql('"&"');
      expect(unescapeScriptText('"\\x22"')).to.eql('"\\""');
    });
  });
});
