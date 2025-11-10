import { describe, expect, test } from "vitest";
import { tryParse } from "./neverthrowLibs";
import z from "zod";

describe("Neverthrow Libs", () => {
  describe("tryParse function", () => {
    test("should return ok result for valid data", () => {
      // Arrange
      const schema = z.string().min(1).max(10);
      const data = "valid";

      // Act
      const result = tryParse(schema, data);

      // Assert
      expect(result.isOk()).toBe(true);
    });

    test("should return err result for invalid data", () => {
      // Arrange
      const schema = z.string().min(1).max(10);
      const data = "";

      // Act
      const result = tryParse(schema, data);

      // Assert
      expect(result.isErr()).toBe(true);
    });
  });
});
