import { describe, expect, it } from 'vitest';
import { changedFields } from '../../src/index';

describe('changedFields', () => {
  it('returns an empty object when nothing changed', () => {
    expect(changedFields({ name: 'A', note: null }, { name: 'A', note: null })).toEqual({});
  });

  it('returns only the fields whose value changed', () => {
    const original = { name: 'Goods', description: 'Stock', active: true };
    const current = { name: 'Goods', description: 'Stock items', active: true };

    expect(changedFields(original, current)).toEqual({ description: 'Stock items' });
  });

  it('returns a cleared field: an empty string and null are changes', () => {
    expect(changedFields({ note: 'x', code: 'y' }, { note: '', code: null })).toEqual({
      note: '',
      code: null,
    });
  });

  it('treats 0, false and an empty string as different values', () => {
    expect(changedFields({ n: 0, f: false }, { n: '', f: 0 })).toEqual({ n: '', f: 0 });
    expect(changedFields({ n: 0 }, { n: 0 })).toEqual({});
  });

  it('compares a list by value, in order, and returns it whole when anything inside changed', () => {
    const lines = [
      { id: 1, qty: 1 },
      { id: 2, qty: 2 },
    ];

    // A copy of the list is the same value.
    expect(changedFields({ items: lines }, { items: lines.map((line) => ({ ...line })) })).toEqual({});

    const edited = [
      { id: 1, qty: 1 },
      { id: 2, qty: 5 },
    ];
    expect(changedFields({ items: lines }, { items: edited })).toEqual({ items: edited });
    // Order is part of the value.
    expect(changedFields({ ids: [1, 2] }, { ids: [2, 1] })).toEqual({ ids: [2, 1] });
    // A shorter or longer list differs.
    expect(changedFields({ ids: [1, 2] }, { ids: [1] })).toEqual({ ids: [1] });
  });

  it('compares a nested object by its fields and returns it whole when it differs', () => {
    expect(changedFields({ a: { b: 1, c: 2 } }, { a: { b: 1, c: 2 } })).toEqual({});
    expect(changedFields({ a: { b: 1, c: 2 } }, { a: { b: 1, c: 3 } })).toEqual({ a: { b: 1, c: 3 } });
  });

  it('returns a field only the current object has, and ignores one only the original has', () => {
    expect(changedFields({ a: 1 }, { a: 1, b: 2 })).toEqual({ b: 2 });
    expect(changedFields({ a: 1, gone: 3 }, { a: 1 })).toEqual({});
  });

  it('treats undefined like a missing field', () => {
    expect(changedFields({ a: 1 }, { a: 1, b: undefined })).toEqual({});
    expect(changedFields({ a: undefined }, { a: undefined })).toEqual({});
  });

  it('does not mutate its arguments and returns a new object', () => {
    const original = { a: 1, list: [1, 2] };
    const current = { a: 2, list: [1, 2, 3] };
    const originalCopy = structuredClone(original);
    const currentCopy = structuredClone(current);

    const changed = changedFields(original, current);

    expect(original).toEqual(originalCopy);
    expect(current).toEqual(currentCopy);
    expect(changed).not.toBe(current);
  });
});
