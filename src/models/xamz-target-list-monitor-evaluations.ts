import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListMonitorEvaluations = {
  AmazonForecastListMonitorEvaluations: "AmazonForecast.ListMonitorEvaluations",
} as const;
export type XAmzTargetListMonitorEvaluations =
  | (typeof XAmzTargetListMonitorEvaluations)[keyof typeof XAmzTargetListMonitorEvaluations]
  | (string & {});

export const xAmzTargetListMonitorEvaluationsSchema: EnumSchema<XAmzTargetListMonitorEvaluations> =
  s.enumOf<XAmzTargetListMonitorEvaluations>(XAmzTargetListMonitorEvaluations);
