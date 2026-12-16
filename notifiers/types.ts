export type NotifyPayload = {
  title: string;
  body: string;
  url?: string;
};

export interface Notifier {
  id: string;
  label: string;
  send(payload: NotifyPayload): Promise<void>;
}
