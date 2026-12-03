import { describe, expect, it } from "vitest";
import { formatDate, formatDateTime, formatLongDateTime, formatTime } from "./date-format";

const timeZone = "America/Argentina/Buenos_Aires";
const value = "2026-10-13T20:15:00.000Z";

describe("date-format", () => {
  it("formats dates as dd/mm/aaaa", () => {
    expect(formatDate(value, { timeZone })).toBe("13/10/2026");
  });

  it("formats times on a 24 h clock", () => {
    expect(formatTime(value, { timeZone })).toBe("17:15");
    expect(formatDateTime(value, { timeZone })).toBe("13/10/2026 17:15");
  });

  it("formats long dates in lowercase without title case", () => {
    expect(formatLongDateTime(value, { timeZone })).toBe("martes 13 de octubre de 2026, 17:15");
  });

  it("returns the original value when it is not a date", () => {
    expect(formatDateTime("sin fecha")).toBe("sin fecha");
  });
});
