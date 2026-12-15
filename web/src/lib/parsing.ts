export function isRecord(value: unknown): value is Record<string, unknown> {
  return !Array.isArray(value) && value !== null && typeof value === "object";
}

export function isString(value: unknown): value is string {
  return typeof value === "string";
}

export function isNumber(value: unknown): value is number {
  return typeof value === "number";
}

export function isNumberOrString(value: unknown): value is number | string {
  return isNumber(value) || isString(value);
}

export function isUndefined(value: unknown): value is undefined {
  return value === undefined;
}

export function isUndefinedOrString(
  value: unknown,
): value is undefined | string {
  return isUndefined(value) || isString(value);
}
