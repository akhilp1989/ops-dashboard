export const hello = "ops";
export type Alert = { id: string; severity: "low" | "high" };
export type OpsEvent =
  | { kind: "alert"; alert: Alert }
  | { kind: "heartbeat"; service: string; at: number }
  | { kind: "deploy"; service: string; version: string };
declare function page(id: string): void;

const raw = JSON.parse('{id:"a1",severity:"critical"}') as Alert;
if (raw.severity === "high") {
  page(raw.id);
}
