import { Env } from "@keybr/config";

export function recordingEnabled(): boolean {
  return Env.getBoolean("DETAILED_RECORDING", false);
}
