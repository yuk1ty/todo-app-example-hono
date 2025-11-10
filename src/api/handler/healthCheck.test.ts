import { describe, expect, test } from "vitest";
import healthCheck from "./healthCheck";

describe("Health Check Handler", () => {
  test("should return 204 status code for GET /hc/", async () => {
    // Arrange & Act
    const response = await healthCheck.request("/hc");

    // Assert
    expect(response.status).toBe(204);
    expect(response.body).toBeNull();
  });

  test("should handle health check with query parameters", async () => {
    // Arrange & Act
    const response = await healthCheck.request("/hc?param=value");

    // Assert
    expect(response.status).toBe(204);
    expect(response.body).toBeNull();
  });

  test("should return 404 for unsupported methods on health endpoint", async () => {
    // Arrange & Act
    const response = await healthCheck.request("/hc", { method: "POST" });

    // Assert
    expect(response.status).toBe(404);
  });

  test("should return 404 for paths outside /hc route", async () => {
    // Arrange & Act
    const response = await healthCheck.request("/other");

    // Assert
    expect(response.status).toBe(404);
  });

  test("should return 404 for root path", async () => {
    // Arrange & Act
    const response = await healthCheck.request("/");

    // Assert
    expect(response.status).toBe(404);
  });

  test("should handle health check with headers", async () => {
    // Arrange & Act
    const response = await healthCheck.request("/hc", {
      headers: {
        Accept: "application/json",
      },
    });

    // Assert
    expect(response.status).toBe(204);
    expect(response.body).toBeNull();
  });
});
