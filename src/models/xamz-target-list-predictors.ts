import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPredictors = {
  AmazonForecastListPredictors: "AmazonForecast.ListPredictors",
} as const;
export type XAmzTargetListPredictors =
  | (typeof XAmzTargetListPredictors)[keyof typeof XAmzTargetListPredictors]
  | (string & {});

export const xAmzTargetListPredictorsSchema: EnumSchema<XAmzTargetListPredictors> =
  s.enumOf<XAmzTargetListPredictors>(XAmzTargetListPredictors);
