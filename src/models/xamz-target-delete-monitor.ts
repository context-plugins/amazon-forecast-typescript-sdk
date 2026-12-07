import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteMonitor = {
  AmazonForecastDeleteMonitor: "AmazonForecast.DeleteMonitor",
} as const;
export type XAmzTargetDeleteMonitor =
  | (typeof XAmzTargetDeleteMonitor)[keyof typeof XAmzTargetDeleteMonitor]
  | (string & {});

export const xAmzTargetDeleteMonitorSchema: EnumSchema<XAmzTargetDeleteMonitor> =
  s.enumOf<XAmzTargetDeleteMonitor>(XAmzTargetDeleteMonitor);
