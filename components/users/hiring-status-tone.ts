import type { StatusTone } from "@/components/ui/status-tone";

/** Tone for the status of a request, proposal or work order in a user's history. */
const hiringStatusTones: Record<string, StatusTone> = {
  pending: "pending",
  requested: "pending",
  awaiting_payment: "pending",
  accepted: "info",
  quoted: "info",
  scheduled: "info",
  in_progress: "info",
  paid: "success",
  completed: "success",
  rejected: "danger",
  cancelled: "danger",
};

export function hiringStatusTone(status: string): StatusTone {
  return hiringStatusTones[status] ?? "neutral";
}
