import type { AcpAdapterV2Flavor } from "@t3tools/provider-acp/server/adapter";
import type * as Effect from "effect/Effect";
import type { AcpRegistrySettings } from "../settings.ts";

// Keep this helper closed over only its arguments. The release builder inserts
// this same function at the registry call site in the official desktop server.
export function withUnii(
  settings: AcpRegistrySettings,
  flavor: AcpAdapterV2Flavor,
  as: typeof Effect.as,
): AcpAdapterV2Flavor {
  if (
    settings.source !== "local" ||
    !/^uniichat-acp(\.exe|\.cmd)?$/i.test(settings.commandPath.split(/[\\/]/).pop() ?? "")
  )
    return flavor;
  const capabilities = flavor.capabilities;
  if (!capabilities || typeof capabilities === "function")
    throw new Error("Missing ACP capabilities");
  return {
    ...flavor,
    capabilities: {
      ...capabilities,
      turns: {
        ...capabilities.turns,
        supportsSteeringByInterruptRestart: false,
        supportsActiveSteering: true,
        activeSteeringInterruptsTools: false,
        activeSteeringAcceptsAttachments: true,
      },
    },
    clientCapabilitiesMeta: { ...flavor.clientCapabilitiesMeta, uniiBackgroundCommands: true },
    extractBackgroundTaskId: ({ toolCallId }) =>
      toolCallId.startsWith("unii-background:") ? toolCallId : undefined,
    isBackgroundCommandTool: ({ toolCallId }) => toolCallId.startsWith("unii-background:"),
    normalizeToolCall: (tool) =>
      tool.toolCallId.startsWith("unii-background:") && typeof tool.data.title === "string"
        ? { ...tool, title: tool.data.title }
        : tool,
    backgroundTasksEndWithProcess: true,
    enablePostSettleContinuation: true,
    // A command can finish after a failed prompt. Its buffered update gets
    // a continuation with no ACP prompt response, so let T3 close it on idle.
    deferFinalizeForBackgroundWork: true,
    steering: {
      send: (runtime, sessionId, message, images) =>
        runtime.request("_session/steer", { sessionId, message, images }).pipe(as(undefined)),
    },
  };
}
