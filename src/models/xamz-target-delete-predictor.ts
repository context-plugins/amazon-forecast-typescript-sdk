import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeletePredictor = {
  AmazonForecastDeletePredictor: "AmazonForecast.DeletePredictor",
} as const;
export type XAmzTargetDeletePredictor =
  | (typeof XAmzTargetDeletePredictor)[keyof typeof XAmzTargetDeletePredictor]
  | (string & {});

export const xAmzTargetDeletePredictorSchema: EnumSchema<XAmzTargetDeletePredictor> =
  s.enumOf<XAmzTargetDeletePredictor>(XAmzTargetDeletePredictor);
