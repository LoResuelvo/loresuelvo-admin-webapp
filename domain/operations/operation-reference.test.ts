import { describe, expect, it } from "vitest";
import { operationReference } from "./operation-reference";

describe("operationReference", () => {
  it("reads the kind and number of an operation id", () => {
    expect(operationReference("jr-9031")).toEqual({ kind: "jr", number: "9031" });
    expect(operationReference("sp-42")).toEqual({ kind: "sp", number: "42" });
  });

  it("keeps unknown ids as they are", () => {
    expect(operationReference("wo-7")).toEqual({ kind: "unknown", id: "wo-7" });
  });
});
