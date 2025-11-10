import { z } from "zod";
import { Result, ok, err } from "neverthrow";

/**
 * Safely parses data using a Zod schema and returns a Result type.
 *
 * @template T - The expected type after successful parsing
 * @param schema - The Zod schema to validate against
 * @param data - The unknown data to parse and validate
 * @returns A Result containing either the parsed data (Ok) or validation error (Err)
 *
 * @example
 * ```ts
 * const schema = z.string().min(1).max(10);
 * const result = tryParse(schema, "valid");
 * if (result.isOk()) {
 *   console.log(result.value); // "valid"
 * } else {
 *   console.error(result.error); // ZodError
 * }
 * ```
 */
export function tryParse<T>(
  schema: z.ZodType<T>,
  data: unknown,
): Result<T, z.ZodError<T>> {
  const result = schema.safeParse(data);

  return result.success ? ok(result.data) : err(result.error);
}
