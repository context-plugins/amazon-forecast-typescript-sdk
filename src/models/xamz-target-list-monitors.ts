import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListMonitors = {
  AmazonForecastListMonitors: "AmazonForecast.ListMonitors",
} as const;
export type XAmzTargetListMonitors =
  | (typeof XAmzTargetListMonitors)[keyof typeof XAmzTargetListMonitors]
  | (string & {});

export const xAmzTargetListMonitorsSchema: EnumSchema<XAmzTargetListMonitors> =
  s.enumOf<XAmzTargetListMonitors>(XAmzTargetListMonitors);
