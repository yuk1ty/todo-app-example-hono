import { describe, expect, test } from "vitest";
import { descriptionSchema, titleSchema } from "./todo";

describe("Todo", () => {
  describe("Title validation", () => {
    test("should accept valid title with 1 character", () => {
      // Arrange
      const text = "a";

      // Act
      const title = titleSchema.parse(text);

      // Assert
      expect(title).toBe(text);
    });

    test("should accept title with 100 characters", () => {
      // Arrange
      const text = "a".repeat(100);

      // Act
      const title = titleSchema.parse(text);

      // Assert
      expect(title).toBe(text);
    });

    test("should accept title with exactly 1024 characters (max length)", () => {
      // Arrange
      const text = "a".repeat(1024);

      // Act
      const title = titleSchema.parse(text);

      // Assert
      expect(title).toBe(text);
    });

    test("should accept title with special characters and spaces", () => {
      // Arrange
      const text = "My Todo: Review & Update! (2024) - Priority #1";

      // Act
      const title = titleSchema.parse(text);

      // Assert
      expect(title).toBe(text);
    });

    test("should reject empty string (0 characters)", () => {
      // Arrange
      const text = "";

      // Act & Assert
      expect(() => titleSchema.parse(text)).toThrow();
    });

    test("should reject title longer than 1024 characters", () => {
      // Arrange
      const text = "a".repeat(1025);

      // Act & Assert
      expect(() => titleSchema.parse(text)).toThrow();
    });

    test("should reject non-string values", () => {
      // Act & Assert
      expect(() => titleSchema.parse(123)).toThrow();
      expect(() => titleSchema.parse(null)).toThrow();
      expect(() => titleSchema.parse(undefined)).toThrow();
      expect(() => titleSchema.parse({})).toThrow();
      expect(() => titleSchema.parse([])).toThrow();
    });
  });

  describe("Description validation", () => {
    test("should reject empty string", () => {
      // Arrange
      const text = "";

      // Act & Assert
      expect(() => descriptionSchema.parse(text)).toThrow();
    });

    test("should accept description with 1 character", () => {
      // Arrange
      const text = "a";

      // Act
      const description = descriptionSchema.parse(text);

      // Assert
      expect(description).toBe(text);
    });

    test("should accept description with 100 characters", () => {
      // Arrange
      const text = "a".repeat(100);

      // Act
      const description = descriptionSchema.parse(text);

      // Assert
      expect(description).toBe(text);
    });

    test("should accept description with exactly 4096 characters (max length)", () => {
      // Arrange
      const text = "a".repeat(4096);

      // Act
      const description = descriptionSchema.parse(text);

      // Assert
      expect(description).toBe(text);
    });

    test("should accept multi-line description with special characters", () => {
      // Arrange
      const text = `This is a detailed description:
      - Task involves multiple steps
      - Priority: High ⭐
      - Due date: 2024-12-31
      - Notes: Review with team & get approval!

      Additional context:
      The implementation should follow best practices.`;

      // Act
      const description = descriptionSchema.parse(text);

      // Assert
      expect(description).toBe(text);
    });

    test("should accept description with unicode characters", () => {
      // Arrange
      const text = "タスクの説明 📝 Descripción del trabajo 🚀 Описание задачи";

      // Act
      const description = descriptionSchema.parse(text);

      // Assert
      expect(description).toBe(text);
    });

    test("should accept whitespace-only description", () => {
      // Arrange
      const text = "   \n\t  ";

      // Act
      const description = descriptionSchema.parse(text);

      // Assert
      expect(description).toBe(text);
    });

    test("should reject description longer than 4096 characters", () => {
      // Arrange
      const text = "a".repeat(4097);

      // Act & Assert
      expect(() => descriptionSchema.parse(text)).toThrow();
    });

    test("should reject non-string values", () => {
      // Act & Assert
      expect(() => descriptionSchema.parse(123)).toThrow();
      expect(() => descriptionSchema.parse(null)).toThrow();
      expect(() => descriptionSchema.parse(undefined)).toThrow();
      expect(() => descriptionSchema.parse({})).toThrow();
      expect(() => descriptionSchema.parse([])).toThrow();
    });
  });
});
