import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAccuracyMetrics = {
  AmazonForecastGetAccuracyMetrics: "AmazonForecast.GetAccuracyMetrics",
} as const;
export type XAmzTargetGetAccuracyMetrics =
  | (typeof XAmzTargetGetAccuracyMetrics)[keyof typeof XAmzTargetGetAccuracyMetrics]
  | (string & {});

export const xAmzTargetGetAccuracyMetricsSchema: EnumSchema<XAmzTargetGetAccuracyMetrics> =
  s.enumOf<XAmzTargetGetAccuracyMetrics>(XAmzTargetGetAccuracyMetrics);
