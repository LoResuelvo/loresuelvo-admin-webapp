export type OperationReference =
  | { readonly kind: "jr" | "sp"; readonly number: string }
  | { readonly kind: "unknown"; readonly id: string };

export function operationReference(id: string): OperationReference {
  const match = /^(jr|sp)-(\d+)$/.exec(id);
  if (!match) return { kind: "unknown", id };
  return { kind: match[1] as "jr" | "sp", number: match[2] };
}
