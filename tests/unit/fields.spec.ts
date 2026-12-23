import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import fields from '../../lib/fields';

describe('meta field definitions', function () {
  it('contains valid, unique property definitions', function () {
    assert.ok(fields.length > 100);

    const properties = new Set<string>();
    fields.forEach((field) => {
      assert.strictEqual(typeof field.property, 'string');
      assert.ok(field.property.length > 0);
      assert.strictEqual(field.property, field.property.trim());
      assert.strictEqual(typeof field.fieldName, 'string');
      assert.ok(field.fieldName.length > 0);
      assert.strictEqual(typeof field.multiple, 'boolean');
      assert.strictEqual(properties.has(field.property), false);
      properties.add(field.property);
    });
  });

  it('maps representative scalar fields to their result names', function () {
    assert.ok(Array.isArray(fields) ? fields.some((item) => typeof item === 'object' && item !== null && typeof {
      multiple: false,
      property: 'og:title',
      fieldName: 'ogTitle',
    } === 'object' && {
      multiple: false,
      property: 'og:title',
      fieldName: 'ogTitle',
    } !== null && Object.entries({
      multiple: false,
      property: 'og:title',
      fieldName: 'ogTitle',
    }).every(([key, value]) => (item as Record<string, unknown>)[key] === value)) : typeof fields === 'object' && fields !== null && typeof {
      multiple: false,
      property: 'og:title',
      fieldName: 'ogTitle',
    } === 'object' && {
      multiple: false,
      property: 'og:title',
      fieldName: 'ogTitle',
    } !== null && Object.entries({
      multiple: false,
      property: 'og:title',
      fieldName: 'ogTitle',
    }).every(([key, value]) => (fields as Record<string, unknown>)[key] === value));
    assert.ok(Array.isArray(fields) ? fields.some((item) => typeof item === 'object' && item !== null && typeof {
      multiple: false,
      property: 'twitter:card',
      fieldName: 'twitterCard',
    } === 'object' && {
      multiple: false,
      property: 'twitter:card',
      fieldName: 'twitterCard',
    } !== null && Object.entries({
      multiple: false,
      property: 'twitter:card',
      fieldName: 'twitterCard',
    }).every(([key, value]) => (item as Record<string, unknown>)[key] === value)) : typeof fields === 'object' && fields !== null && typeof {
      multiple: false,
      property: 'twitter:card',
      fieldName: 'twitterCard',
    } === 'object' && {
      multiple: false,
      property: 'twitter:card',
      fieldName: 'twitterCard',
    } !== null && Object.entries({
      multiple: false,
      property: 'twitter:card',
      fieldName: 'twitterCard',
    }).every(([key, value]) => (fields as Record<string, unknown>)[key] === value));
    assert.ok(Array.isArray(fields) ? fields.some((item) => typeof item === 'object' && item !== null && typeof {
      multiple: false,
      property: 'article:author',
      fieldName: 'articleAuthor',
    } === 'object' && {
      multiple: false,
      property: 'article:author',
      fieldName: 'articleAuthor',
    } !== null && Object.entries({
      multiple: false,
      property: 'article:author',
      fieldName: 'articleAuthor',
    }).every(([key, value]) => (item as Record<string, unknown>)[key] === value)) : typeof fields === 'object' && fields !== null && typeof {
      multiple: false,
      property: 'article:author',
      fieldName: 'articleAuthor',
    } === 'object' && {
      multiple: false,
      property: 'article:author',
      fieldName: 'articleAuthor',
    } !== null && Object.entries({
      multiple: false,
      property: 'article:author',
      fieldName: 'articleAuthor',
    }).every(([key, value]) => (fields as Record<string, unknown>)[key] === value));
    assert.ok(Array.isArray(fields) ? fields.some((item) => typeof item === 'object' && item !== null && typeof {
      multiple: false,
      property: 'al:ios:url',
      fieldName: 'alIosUrl',
    } === 'object' && {
      multiple: false,
      property: 'al:ios:url',
      fieldName: 'alIosUrl',
    } !== null && Object.entries({
      multiple: false,
      property: 'al:ios:url',
      fieldName: 'alIosUrl',
    }).every(([key, value]) => (item as Record<string, unknown>)[key] === value)) : typeof fields === 'object' && fields !== null && typeof {
      multiple: false,
      property: 'al:ios:url',
      fieldName: 'alIosUrl',
    } === 'object' && {
      multiple: false,
      property: 'al:ios:url',
      fieldName: 'alIosUrl',
    } !== null && Object.entries({
      multiple: false,
      property: 'al:ios:url',
      fieldName: 'alIosUrl',
    }).every(([key, value]) => (fields as Record<string, unknown>)[key] === value));
    assert.ok(Array.isArray(fields) ? fields.some((item) => typeof item === 'object' && item !== null && typeof {
      multiple: false,
      property: 'fb:app_id',
      fieldName: 'fbAppId',
    } === 'object' && {
      multiple: false,
      property: 'fb:app_id',
      fieldName: 'fbAppId',
    } !== null && Object.entries({
      multiple: false,
      property: 'fb:app_id',
      fieldName: 'fbAppId',
    }).every(([key, value]) => (item as Record<string, unknown>)[key] === value)) : typeof fields === 'object' && fields !== null && typeof {
      multiple: false,
      property: 'fb:app_id',
      fieldName: 'fbAppId',
    } === 'object' && {
      multiple: false,
      property: 'fb:app_id',
      fieldName: 'fbAppId',
    } !== null && Object.entries({
      multiple: false,
      property: 'fb:app_id',
      fieldName: 'fbAppId',
    }).every(([key, value]) => (fields as Record<string, unknown>)[key] === value));
  });

  it('marks array-backed fields as multiple', function () {
    assert.ok(Array.isArray(fields) ? fields.some((item) => typeof item === 'object' && item !== null && typeof {
      multiple: true,
      property: 'og:image',
      fieldName: 'ogImageProperty',
    } === 'object' && {
      multiple: true,
      property: 'og:image',
      fieldName: 'ogImageProperty',
    } !== null && Object.entries({
      multiple: true,
      property: 'og:image',
      fieldName: 'ogImageProperty',
    }).every(([key, value]) => (item as Record<string, unknown>)[key] === value)) : typeof fields === 'object' && fields !== null && typeof {
      multiple: true,
      property: 'og:image',
      fieldName: 'ogImageProperty',
    } === 'object' && {
      multiple: true,
      property: 'og:image',
      fieldName: 'ogImageProperty',
    } !== null && Object.entries({
      multiple: true,
      property: 'og:image',
      fieldName: 'ogImageProperty',
    }).every(([key, value]) => (fields as Record<string, unknown>)[key] === value));
    assert.ok(Array.isArray(fields) ? fields.some((item) => typeof item === 'object' && item !== null && typeof {
      multiple: true,
      property: 'og:locale:alternate',
      fieldName: 'ogLocaleAlternate',
    } === 'object' && {
      multiple: true,
      property: 'og:locale:alternate',
      fieldName: 'ogLocaleAlternate',
    } !== null && Object.entries({
      multiple: true,
      property: 'og:locale:alternate',
      fieldName: 'ogLocaleAlternate',
    }).every(([key, value]) => (item as Record<string, unknown>)[key] === value)) : typeof fields === 'object' && fields !== null && typeof {
      multiple: true,
      property: 'og:locale:alternate',
      fieldName: 'ogLocaleAlternate',
    } === 'object' && {
      multiple: true,
      property: 'og:locale:alternate',
      fieldName: 'ogLocaleAlternate',
    } !== null && Object.entries({
      multiple: true,
      property: 'og:locale:alternate',
      fieldName: 'ogLocaleAlternate',
    }).every(([key, value]) => (fields as Record<string, unknown>)[key] === value));
    assert.ok(Array.isArray(fields) ? fields.some((item) => typeof item === 'object' && item !== null && typeof {
      multiple: true,
      property: 'music:song:url',
      fieldName: 'musicSongUrl',
    } === 'object' && {
      multiple: true,
      property: 'music:song:url',
      fieldName: 'musicSongUrl',
    } !== null && Object.entries({
      multiple: true,
      property: 'music:song:url',
      fieldName: 'musicSongUrl',
    }).every(([key, value]) => (item as Record<string, unknown>)[key] === value)) : typeof fields === 'object' && fields !== null && typeof {
      multiple: true,
      property: 'music:song:url',
      fieldName: 'musicSongUrl',
    } === 'object' && {
      multiple: true,
      property: 'music:song:url',
      fieldName: 'musicSongUrl',
    } !== null && Object.entries({
      multiple: true,
      property: 'music:song:url',
      fieldName: 'musicSongUrl',
    }).every(([key, value]) => (fields as Record<string, unknown>)[key] === value));
  });
});
