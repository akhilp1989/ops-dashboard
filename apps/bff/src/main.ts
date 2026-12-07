import type { Alert, OpsEvent } from "@ops/shared";

const a: Alert = { id: "ai", severity: "low" };

console.log(a);
function describe(e: OpsEvent): string {
  switch (e.kind) {
    case "alert":
      return `alert ${e.alert.id}`;
    case "heartbeat":
      return `heartbeat from ${e.service}`;
  }
}
console.log(describe({ kind: "alert", alert: { id: "a1", severity: "high" } }));
