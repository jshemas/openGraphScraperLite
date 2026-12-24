import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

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
      assert.deepStrictEqual(isUrlValid('https://example.com', defaultSettings), true);
    });

    it('returns false for an empty or invalid URL', function () {
      assert.deepStrictEqual(isUrlValid('', defaultSettings), false);
      assert.deepStrictEqual(isUrlValid('not a URL', defaultSettings), false);
    });

    it('returns false when the value is not a string', function () {
      // @ts-ignore
      assert.deepStrictEqual(isUrlValid(null, defaultSettings), false);
    });
  });

  describe('findImageTypeFromUrl', function () {
    it('foobar.com/image.png?test=true', function () {
      const type = findImageTypeFromUrl('foobar.com/image.png?test=true');
      assert.deepStrictEqual(type, 'png');
    });

    it('foobar.com/image.png', function () {
      const type = findImageTypeFromUrl('foobar.com/image.png');
      assert.deepStrictEqual(type, 'png');
    });

    it('image.png', function () {
      const type = findImageTypeFromUrl('image.png');
      assert.deepStrictEqual(type, 'png');
    });

    it('image', function () {
      const type = findImageTypeFromUrl('image');
      assert.deepStrictEqual(type, 'image');
    });

    it('empty string', function () {
      const type = findImageTypeFromUrl('');
      assert.deepStrictEqual(type, '');
    });

    it('normalizes case and ignores URL fragments', function () {
      assert.deepStrictEqual(findImageTypeFromUrl('https://example.com/image.PNG#preview'), 'png');
    });
  });

  describe('isImageTypeValid', function () {
    it('when type is png', function () {
      const valid = isImageTypeValid('png');
      assert.deepStrictEqual(valid, true);
    });

    it('when type is foo', function () {
      const valid = isImageTypeValid('foo');
      assert.deepStrictEqual(valid, false);
    });
  });

  describe('removeNestedUndefinedValues', function () {
    it('when there is no undef values', function () {
      const object = removeNestedUndefinedValues({ one: 1 });
      assert.deepStrictEqual(object, { one: 1 });
    });

    it('when there is undef values', function () {
      const object = removeNestedUndefinedValues({ one: 1, two: undefined });
      assert.deepStrictEqual(object, { one: 1 });
    });

    it('when there is a nested undef value', function () {
      const object = removeNestedUndefinedValues({ one: 1, two: { three: undefined } });
      assert.deepStrictEqual(object, { one: 1, two: {} });
    });
  });

  describe('optionSetup', function () {
    it('when passing nothing into optionSetup', function () {
      const { options } = optionSetup({});
      assert.deepStrictEqual(options, { onlyGetOpenGraphInfo: false });
    });

    it('when passing onlyGetOpenGraphInfo into optionSetup', function () {
      const { options } = optionSetup({ onlyGetOpenGraphInfo: true });
      assert.deepStrictEqual(options, { onlyGetOpenGraphInfo: true });
    });
  });

  describe('isCustomMetaTagsValid', function () {
    it('when passing a non-array into isCustomMetaTagsValid', function () {
      // @ts-ignore
      const response = isCustomMetaTagsValid({});
      assert.deepStrictEqual(response, false);
    });

    it('when passing a valid custom tag into isCustomMetaTagsValid', function () {
      const response = isCustomMetaTagsValid([{
        multiple: false,
        property: 'foo',
        fieldName: 'fooTag',
      }]);
      assert.deepStrictEqual(response, true);
    });

    it('when passing an empty array into isCustomMetaTagsValid', function () {
      const response = isCustomMetaTagsValid([]);
      assert.deepStrictEqual(response, true);
    });

    it('rejects null custom tags without throwing', function () {
      // @ts-ignore
      const response = isCustomMetaTagsValid([null]);
      assert.deepStrictEqual(response, false);
    });

    it('when passing a custom tag missing property into isCustomMetaTagsValid', function () {
      // @ts-ignore
      const response = isCustomMetaTagsValid([{
        multiple: false,
        fieldName: 'fooTag',
      }]);
      assert.deepStrictEqual(response, false);
    });

    it('when passing a custom tag invalid property into isCustomMetaTagsValid', function () {
      const response = isCustomMetaTagsValid([{
        multiple: false,
        property: 'foo',
        // @ts-ignore
        fieldName: true,
      }]);
      assert.deepStrictEqual(response, false);
    });

    it('when passing a custom tag missing multiple into isCustomMetaTagsValid', function () {
      // @ts-ignore
      const response = isCustomMetaTagsValid([{
        property: 'foo',
        fieldName: 'fooTag',
      }]);
      assert.deepStrictEqual(response, false);
    });

    it('when passing a custom tag with invalid multiple and property types into isCustomMetaTagsValid', function () {
      const response = isCustomMetaTagsValid([{
        // @ts-ignore
        multiple: 'false',
        // @ts-ignore
        property: true,
        fieldName: 'fooTag',
      }]);
      assert.deepStrictEqual(response, false);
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
      assert.deepStrictEqual(response, false);
    });

    it('when passing a invalid array into isCustomMetaTagsValid', function () {
      // @ts-ignore
      const response = isCustomMetaTagsValid(['foo', 'bar']);
      assert.deepStrictEqual(response, false);
    });
  });

  describe('unescapeScriptText', function () {
    it('is needed because `JSON.parse()` is not able to parse string with \\xHH', function () {
      assert.deepStrictEqual(JSON.parse('"\\u2611"'), '☑');
      assert.throws(() => {
        JSON.parse('"\\x26"');
      }, SyntaxError);
    });

    it('should unescape script text', function () {
      assert.deepStrictEqual(unescapeScriptText('"\\x27"'), '"\'"');
      assert.deepStrictEqual(unescapeScriptText('"\\x26"'), '"&"');
      assert.deepStrictEqual(unescapeScriptText('"\\x22"'), '"\\""');
    });
  });
});
