import type { ClaimStatus } from "@/domain/claims/claim";
import type { StatusTone } from "@/components/ui/status-tone";

export const claimStatusTones: Record<ClaimStatus, StatusTone> = {
  open: "info",
  in_review: "pending",
  resolved: "success",
  dismissed: "neutral",
};
