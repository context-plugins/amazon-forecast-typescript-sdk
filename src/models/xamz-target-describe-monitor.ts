import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeMonitor = {
  AmazonForecastDescribeMonitor: "AmazonForecast.DescribeMonitor",
} as const;
export type XAmzTargetDescribeMonitor =
  | (typeof XAmzTargetDescribeMonitor)[keyof typeof XAmzTargetDescribeMonitor]
  | (string & {});

export const xAmzTargetDescribeMonitorSchema: EnumSchema<XAmzTargetDescribeMonitor> =
  s.enumOf<XAmzTargetDescribeMonitor>(XAmzTargetDescribeMonitor);
