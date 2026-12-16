import { ntfyNotifier } from "./ntfy";
import type { Notifier } from "./types";

export function getNotifiers(): Notifier[] {
  return [ntfyNotifier];
}

export function getDefaultNotifier(): Notifier {
  return ntfyNotifier;
}
