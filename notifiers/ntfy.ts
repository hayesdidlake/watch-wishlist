import type { Notifier, NotifyPayload } from "./types";

/** Default notifier for later phases. Phase 1 stub — no network. */
export const ntfyNotifier: Notifier = {
  id: "ntfy",
  label: "ntfy",
  async send(_payload: NotifyPayload) {
    // Wired in Phase 4 using NTFY_TOPIC / NTFY_SERVER.
  },
};
