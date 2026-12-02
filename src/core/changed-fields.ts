type Fields = Record<string, unknown>;

/** Whether two values are the same by value. A copy of a value is the same value. */
function sameValue(a: unknown, b: unknown): boolean {
  if (Array.isArray(a) || Array.isArray(b)) {
    return (
      Array.isArray(a) &&
      Array.isArray(b) &&
      a.length === b.length &&
      a.every((item, index) => sameValue(item, b[index]))
    );
  }
  if (a !== null && b !== null && typeof a === 'object' && typeof b === 'object') {
    const left = a as Fields;
    const right = b as Fields;
    const keys = new Set([...Object.keys(left), ...Object.keys(right)]);
    return [...keys].every((key) => sameValue(left[key], right[key]));
  }
  return Object.is(a, b);
}

/**
 * The top-level fields of `current` whose value differs from `original`: the body for an update
 * that sends only what changed (`table.patch(id, changedFields(loaded, edited))`).
 *
 * - Values compare by value, so a copy of a value is the same value.
 * - A list is compared whole, in order, and returned whole when anything inside it changed; it is
 *   never a partial list. A nested object is compared by its fields and returned whole when it
 *   differs (no deep merge).
 * - A cleared field (`''` or `null`) is a change. `0`, `false` and `''` are different values.
 * - A field only `original` has is not returned: a body cannot say "missing". `undefined` and a
 *   missing field are the same, because JSON drops both.
 * - The arguments are not changed. When nothing changed the result is `{}`.
 *
 * Build both objects with the same serializer. A number loaded as `"6.5"` and sent as `6.5` is a
 * different value, so comparing raw API data with a form payload reports a change that is not
 * one. A partial body is right for plain table routes; a route with its own validation, or one
 * that needs the whole document (line items, a `version`), may need the full body.
 *
 * @param original - The object as it was loaded.
 * @param current - The object as edited.
 * @returns Only the changed fields.
 */
export function changedFields<T extends Fields>(original: T, current: T): Partial<T> {
  const changed: Partial<T> = {};
  for (const key of Object.keys(current) as Array<keyof T & string>) {
    const value = current[key];
    if (value === undefined) continue;
    if (!sameValue(original[key], value)) changed[key] = value;
  }
  return changed;
}
